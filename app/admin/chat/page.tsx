import { prisma } from '@/lib/prisma'
import { getCurrentAdmin } from '@/lib/auth'
import { redirect } from 'next/navigation'
import ChatInbox from '@/components/admin/ChatInbox'

export const runtime = 'nodejs'

export default async function AdminChatPage() {
  const admin = await getCurrentAdmin()
  if (!admin) {
    redirect('/admin/login')
  }

  const sessions = await prisma.chatSession.findMany({
    orderBy: { updatedAt: 'desc' },
    include: {
      messages: {
        orderBy: { createdAt: 'asc' },
      },
      admin: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Live Chat Inbox
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage and respond to visitor chat sessions
        </p>
      </div>

      <ChatInbox sessions={sessions} currentAdminId={admin.id} />
    </div>
  )
}

