'use client'

import { useState, useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { io, Socket } from 'socket.io-client'
import { FiMessageCircle, FiX, FiSend, FiMinimize2 } from 'react-icons/fi'

interface Message {
  id: string
  sender: 'visitor' | 'support' | 'system'
  message: string
  timestamp: Date
}

export function ChatWidget() {
  const t = useTranslations('chat')
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [socket, setSocket] = useState<Socket | null>(null)
  const [connected, setConnected] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const visitorIdRef = useRef<string | null>(null)

  useEffect(() => {
    // Only connect when chat is opened
    if (!isOpen) return

    // Check if we're in the browser
    if (typeof window === 'undefined') return

    // Get or create visitor ID
    let visitorId = localStorage.getItem('chatVisitorId')
    if (!visitorId) {
      visitorId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('chatVisitorId', visitorId)
    }
    visitorIdRef.current = visitorId

    // Initialize Socket.io connection only when needed
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || '/api/socket'
    const newSocket = io(socketUrl, {
      query: { visitorId },
      path: '/api/socket',
      transports: ['websocket', 'polling'],
      autoConnect: true,
    })

    newSocket.on('connect', () => {
      setConnected(true)
    })

    newSocket.on('disconnect', () => {
      setConnected(false)
    })

    // Listen for visitor:init event from server
    newSocket.on('visitor:init', (data: { visitorId: string; sessionId?: string }) => {
      if (data.visitorId && data.visitorId !== visitorId) {
        // Server assigned a different visitor ID, update it
        localStorage.setItem('chatVisitorId', data.visitorId)
        visitorIdRef.current = data.visitorId
      }
    })

    newSocket.on('connected', (data?: { visitorId?: string }) => {
      if (data?.visitorId) {
        localStorage.setItem('chatVisitorId', data.visitorId)
        visitorIdRef.current = data.visitorId
      }
    })

    newSocket.on('message', (data: Message) => {
      setMessages((prev) => [...prev, data])
    })

    newSocket.on('error', (error: string) => {
      console.error('Socket error:', error)
      setMessages((prev) => [
        ...prev,
        {
          id: `error_${Date.now()}`,
          sender: 'system',
          message: error,
          timestamp: new Date(),
        },
      ])
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!socket || !inputMessage.trim()) return

    socket.emit('message', { message: inputMessage.trim() })
    setInputMessage('')
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-colors flex items-center justify-center z-50"
        aria-label={t('open')}
      >
        <FiMessageCircle className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div
      className={`fixed bottom-6 right-6 w-96 bg-white dark:bg-gray-800 rounded-lg shadow-2xl z-50 flex flex-col ${
        isMinimized ? 'h-14' : 'h-[600px]'
      } transition-all duration-300`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div
            className={`w-2 h-2 rounded-full ${
              connected ? 'bg-green-500' : 'bg-gray-400'
            }`}
          />
          <h3 className="font-semibold">{t('title')}</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            aria-label={t('minimize')}
          >
            <FiMinimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            aria-label="Close"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                <p>{connected ? t('connected') : t('connecting')}</p>
              </div>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'visitor' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.sender === 'visitor'
                      ? 'bg-primary-600 text-white'
                      : msg.sender === 'support'
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
                      : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 text-sm'
                  }`}
                >
                  <p>{msg.message}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={t('placeholder')}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                disabled={!connected}
              />
              <button
                type="submit"
                disabled={!connected || !inputMessage.trim()}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                aria-label={t('send')}
              >
                <FiSend className="w-5 h-5" />
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  )
}
