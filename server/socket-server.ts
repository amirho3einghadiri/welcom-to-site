import { Server as SocketIOServer } from 'socket.io'
import { Server as HTTPServer } from 'http'
import { prisma } from '../lib/prisma'
import { ChatMessageSender, ChatSessionStatus, ChatSession, ChatMessage } from '@prisma/client'

// Generate a simple UUID-like string
function generateVisitorId(): string {
  return `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Type for admin session summary with messages
type AdminSessionSummary = Awaited<
  ReturnType<typeof prisma.chatSession.findMany<{
    where: { status: 'active' }
    include: { messages: true }
  }>>
>[0]

// Type for ChatSession with messages
type ChatSessionWithMessages = ChatSession & {
  messages: ChatMessage[]
}

interface ServerToClientEvents {
  message: (data: { id: string; sessionId: string; sender: string; message: string; createdAt: Date }) => void
  connected: (data?: { visitorId?: string }) => void
  'visitor:init': (data: { visitorId: string; sessionId?: string }) => void
  error: (error: string) => void
  session: (data: { sessionId: string; status: string }) => void
  sessions: (sessions: AdminSessionSummary[]) => void
  'session-update': (session: ChatSessionWithMessages) => void
  'new-message': (data: { sessionId: string; message: ChatMessage }) => void
}

interface ClientToServerEvents {
  message: (data: { message: string }) => void
  join: (data: { visitorId: string }) => void
  'admin:join': () => void
  'admin:join-session': (data: { sessionId: string; adminId: string }) => void
  'admin:message': (data: { sessionId: string; message: string; adminId: string }) => void
  'admin:close-session': (data: { sessionId: string }) => void
}

export function initializeSocketServer(httpServer: HTTPServer) {
  const io = new SocketIOServer<ClientToServerEvents, ServerToClientEvents>(httpServer, {
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
    },
    path: '/api/socket',
  })

  // Admin namespace
  const adminNamespace = io.of('/admin')
  adminNamespace.on('connection', async (socket) => {
    console.log('Admin connected:', socket.id)

    // Join admin room
    socket.join('admins')

    // Load all active sessions for admin
    try {
      const sessions = await prisma.chatSession.findMany({
        where: { status: 'active' },
        include: {
          messages: {
            orderBy: { createdAt: 'asc' },
          },
        },
      })
      socket.emit('sessions', sessions)
    } catch (error) {
      console.error('Error loading sessions:', error)
    }

    // Handle admin joining a session
    socket.on('admin:join-session', async (data: { sessionId: string; adminId: string }) => {
      try {
        await prisma.chatSession.update({
          where: { id: data.sessionId },
          data: { adminId: data.adminId },
        })
        socket.join(`session:${data.sessionId}`)
      } catch (error) {
        console.error('Error joining session:', error)
      }
    })

    // Handle admin messages
    socket.on('admin:message', async (data: { sessionId: string; message: string; adminId: string }) => {
      try {
        const message = await prisma.chatMessage.create({
          data: {
            sessionId: data.sessionId,
            sender: ChatMessageSender.admin,
            message: data.message,
          },
        })

        // Update session admin if not set
        await prisma.chatSession.update({
          where: { id: data.sessionId },
          data: { adminId: data.adminId },
        })

        // Emit to all in session (visitor and other admins)
        io.to(`session:${data.sessionId}`).emit('message', {
          id: message.id,
          sessionId: message.sessionId,
          sender: message.sender,
          message: message.message,
          createdAt: message.createdAt,
        })
      } catch (error) {
        console.error('Error sending admin message:', error)
        socket.emit('error', 'Failed to send message')
      }
    })

    // Handle closing session
    socket.on('admin:close-session', async (data: { sessionId: string }) => {
      try {
        await prisma.chatSession.update({
          where: { id: data.sessionId },
          data: {
            status: ChatSessionStatus.closed,
            endedAt: new Date(),
          },
        })

        io.to(`session:${data.sessionId}`).emit('session', {
          sessionId: data.sessionId,
          status: 'closed',
        })
      } catch (error) {
        console.error('Error closing session:', error)
      }
    })
  })

  // Visitor namespace (default)
  io.on('connection', async (socket) => {
    let visitorId = socket.handshake.query.visitorId as string
    let sessionId: string | null = null

    // Generate visitor ID if not provided
    if (!visitorId) {
      visitorId = generateVisitorId()
    }

    // Create or get chat session
    try {
      const session = await prisma.chatSession.upsert({
        where: { visitorId },
        update: {
          status: ChatSessionStatus.active,
        },
        create: {
          visitorId,
          status: ChatSessionStatus.active,
        },
      })
      sessionId = session.id

      // Load existing messages
      const messages = await prisma.chatMessage.findMany({
        where: { sessionId },
        orderBy: { createdAt: 'asc' },
      })

      socket.join(`session:${sessionId}`)
      
      // Emit visitor:init event with visitorId and sessionId
      socket.emit('visitor:init', {
        visitorId: session.visitorId,
        sessionId: session.id,
      })
      
      socket.emit('connected', { visitorId: session.visitorId })

      // Send existing messages
      messages.forEach((msg) => {
        socket.emit('message', {
          id: msg.id,
          sessionId: msg.sessionId,
          sender: msg.sender,
          message: msg.message,
          createdAt: msg.createdAt,
        })
      })

      // Notify admins of new/active session
      const sessionWithMessages: ChatSessionWithMessages = {
        ...session,
        messages,
      }
      adminNamespace.to('admins').emit('session-update', sessionWithMessages)
    } catch (error) {
      console.error('Error creating chat session:', error)
      socket.emit('error', 'Failed to initialize chat session')
      return
    }

    // Handle incoming messages from visitor
    socket.on('message', async (data) => {
      if (!sessionId) return

      try {
        // Save message to database
        const message = await prisma.chatMessage.create({
          data: {
            sessionId,
            sender: ChatMessageSender.visitor,
            message: data.message,
          },
        })

        // Update session timestamp
        await prisma.chatSession.update({
          where: { id: sessionId },
          data: { updatedAt: new Date() },
        })

        // Emit to all clients in the session (visitor and admins)
        io.to(`session:${sessionId}`).emit('message', {
          id: message.id,
          sessionId: message.sessionId,
          sender: message.sender,
          message: message.message,
          createdAt: message.createdAt,
        })

        // Notify admins
        adminNamespace.to('admins').emit('new-message', {
          sessionId,
          message,
        })
      } catch (error) {
        console.error('Error saving message:', error)
        socket.emit('error', 'Failed to send message')
      }
    })

    // Handle disconnect
    socket.on('disconnect', async () => {
      // Keep session active for potential reconnection
      // Sessions are closed manually by admins
    })
  })

  return io
}
