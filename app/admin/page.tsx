import { prisma } from '@/lib/prisma'
import { getCurrentAdmin } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { FiUsers, FiMessageSquare, FiBriefcase, FiTrendingUp } from 'react-icons/fi'

export const runtime = 'nodejs'

export default async function AdminDashboard() {
  const admin = await getCurrentAdmin()
  if (!admin) {
    redirect('/admin/login')
  }

  // Fetch dashboard stats
  const [leadsCount, activeChats, caseStudiesCount, testimonialsCount] = await Promise.all([
    prisma.lead.count(),
    prisma.chatSession.count({ where: { status: 'active' } }),
    prisma.caseStudy.count({ where: { published: true } }),
    prisma.testimonial.count({ where: { active: true } }),
  ])

  const recentLeads = await prisma.lead.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      name: true,
      email: true,
      company: true,
      source: true,
      createdAt: true,
    },
  })

  const recentChats = await prisma.chatSession.findMany({
    take: 5,
    where: { status: 'active' },
    orderBy: { updatedAt: 'desc' },
    include: {
      messages: {
        take: 1,
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  const stats = [
    {
      label: 'Total Leads',
      value: leadsCount,
      icon: FiUsers,
      color: 'bg-blue-500',
    },
    {
      label: 'Active Chats',
      value: activeChats,
      icon: FiMessageSquare,
      color: 'bg-green-500',
    },
    {
      label: 'Case Studies',
      value: caseStudiesCount,
      icon: FiBriefcase,
      color: 'bg-purple-500',
    },
    {
      label: 'Testimonials',
      value: testimonialsCount,
      icon: FiTrendingUp,
      color: 'bg-yellow-500',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Welcome back, {admin.name || admin.email}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Leads
          </h2>
          <div className="space-y-4">
            {recentLeads.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No leads yet
              </p>
            ) : (
              recentLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {lead.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {lead.email}
                      </p>
                      {lead.company && (
                        <p className="text-sm text-gray-500 dark:text-gray-500">
                          {lead.company}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded">
                        {lead.source}
                      </span>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <a
            href="/admin/leads"
            className="mt-4 inline-block text-sm text-purple-600 dark:text-purple-400 hover:underline"
          >
            View all leads →
          </a>
        </div>

        {/* Active Chats */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Active Chats
          </h2>
          <div className="space-y-4">
            {recentChats.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No active chats
              </p>
            ) : (
              recentChats.map((chat) => (
                <div
                  key={chat.id}
                  className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white">
                        Visitor {chat.visitorId.slice(0, 8)}
                      </p>
                      {chat.messages[0] && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 truncate">
                          {chat.messages[0].message}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {new Date(chat.updatedAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <a
            href="/admin/chat"
            className="mt-4 inline-block text-sm text-purple-600 dark:text-purple-400 hover:underline"
          >
            View all chats →
          </a>
        </div>
      </div>
    </div>
  )
}

