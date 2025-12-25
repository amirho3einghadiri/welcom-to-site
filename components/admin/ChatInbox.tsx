'use client'

import { useState, useEffect } from 'react'
import { io, Socket } from 'socket.io-client'
import { ChatSession, ChatMessage } from '@prisma/client'
import { FiMessageSquare, FiX, FiSend, FiCheckCircle } from 'react-icons/fi'

interface ChatInboxProps {
  sessions: (ChatSession & {
    messages: ChatMessage[]
    admin: { name: string | null; email: string } | null
  })[]
  currentAdminId: string
}

export default function ChatInbox({ sessions: initialSessions, currentAdminId }: ChatInboxProps) {
  const [sessions, setSessions] = useState(initialSessions)
  const [selectedSession, setSelectedSession] = useState<string | null>(null)
  const [socket, setSocket] = useState<Socket | null>(null)
  const [messageInput, setMessageInput] = useState('')
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    // Connect to Socket.io admin namespace
    const newSocket = io(`${process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3000'}/admin`, {
      path: '/api/socket',
      transports: ['websocket', 'polling'],
    })

    newSocket.on('connect', () => {
      setConnected(true)
    })

    newSocket.on('disconnect', () => {
      setConnected(false)
    })

    newSocket.on('sessions', (data: typeof initialSessions) => {
      setSessions(data)
    })

    newSocket.on('session-update', (data: any) => {
      setSessions((prev) => {
        const existing = prev.find((s) => s.id === data.id)
        if (existing) {
          return prev.map((s) => (s.id === data.id ? { ...s, ...data } : s))
        }
        return [...prev, data]
      })
    })

    newSocket.on('new-message', (data: { sessionId: string; message: ChatMessage }) => {
      setSessions((prev) =>
        prev.map((session) => {
          if (session.id === data.sessionId) {
            return {
              ...session,
              messages: [...session.messages, data.message],
              updatedAt: new Date(),
            }
          }
          return session
        })
      )
    })

    newSocket.on('message', (data: ChatMessage & { sessionId: string }) => {
      setSessions((prev) =>
        prev.map((session) => {
          if (session.id === data.sessionId) {
            return {
              ...session,
              messages: [...session.messages, data],
              updatedAt: new Date(),
            }
          }
          return session
        })
      )
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [])

  const handleSendMessage = async () => {
    if (!selectedSession || !messageInput.trim() || !socket) return

    try {
      // Join session if not already joined
      socket.emit('admin:join-session', {
        sessionId: selectedSession,
        adminId: currentAdminId,
      })

      socket.emit('admin:message', {
        sessionId: selectedSession,
        message: messageInput.trim(),
        adminId: currentAdminId,
      })

      setMessageInput('')
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  const handleCloseSession = async (sessionId: string) => {
    if (!socket) return

    try {
      socket.emit('admin:close-session', { sessionId })
      setSessions((prev) =>
        prev.map((session) =>
          session.id === sessionId
            ? { ...session, status: 'closed' as const, endedAt: new Date() }
            : session
        )
      )
      if (selectedSession === sessionId) {
        setSelectedSession(null)
      }
    } catch (error) {
      console.error('Error closing session:', error)
    }
  }

  // Join selected session when it changes
  useEffect(() => {
    if (selectedSession && socket && connected) {
      socket.emit('admin:join-session', {
        sessionId: selectedSession,
        adminId: currentAdminId,
      })
    }
  }, [selectedSession, socket, connected, currentAdminId])

  const currentSession = sessions.find((s) => s.id === selectedSession)
  const activeSessions = sessions.filter((s) => s.status === 'active')

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow h-[calc(100vh-250px)] flex">
      {/* Sessions List */}
      <div className="w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Chat Sessions ({activeSessions.length} active)
          </h2>
          <div className="mt-2 flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`}
            />
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {sessions.length === 0 ? (
            <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">
              No chat sessions yet
            </div>
          ) : (
            sessions.map((session) => (
              <button
                key={session.id}
                onClick={() => setSelectedSession(session.id)}
                className={`w-full p-4 text-left border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                  selectedSession === session.id
                    ? 'bg-purple-50 dark:bg-purple-900/20 border-l-4 border-l-purple-600'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    Visitor {session.visitorId.slice(0, 8)}
                  </span>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      session.status === 'active'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {session.status}
                  </span>
                </div>
                {session.messages.length > 0 && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {session.messages[session.messages.length - 1].message}
                  </p>
                )}
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  {new Date(session.updatedAt).toLocaleString()}
                </p>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {currentSession ? (
          <>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Chat with Visitor {currentSession.visitorId.slice(0, 8)}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Started {new Date(currentSession.startedAt).toLocaleString()}
                </p>
              </div>
              {currentSession.status === 'active' && (
                <button
                  onClick={() => handleCloseSession(currentSession.id)}
                  className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  Close Session
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentSession.messages.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  No messages yet. Start the conversation!
                </div>
              ) : (
                currentSession.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === 'admin' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === 'admin'
                          ? 'bg-purple-600 text-white'
                          : message.sender === 'system'
                          ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-center'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                      }`}
                    >
                      <p className="text-sm">{message.message}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender === 'admin'
                            ? 'text-purple-100'
                            : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {new Date(message.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {currentSession.status === 'active' && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!messageInput.trim() || !connected}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    <FiSend className="w-4 h-4" />
                    Send
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
            <div className="text-center">
              <FiMessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Select a chat session to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

