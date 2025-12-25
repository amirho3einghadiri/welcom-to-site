import { prisma } from '@/lib/prisma'
import { getCurrentAdmin } from '@/lib/auth'
import { redirect } from 'next/navigation'
import LeadsTable from '@/components/admin/LeadsTable'

export const runtime = 'nodejs'

export default async function AdminLeadsPage() {
  const admin = await getCurrentAdmin()
  if (!admin) {
    redirect('/admin/login')
  }

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Leads Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage and track all incoming leads
          </p>
        </div>
      </div>

      <LeadsTable leads={leads} />
    </div>
  )
}

