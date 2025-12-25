import { redirect } from 'next/navigation'
import { getCurrentAdmin } from '@/lib/auth'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminHeader from '@/components/admin/AdminHeader'

// Force Node.js runtime to support jsonwebtoken and bcrypt
export const runtime = 'nodejs'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Get the URL to check if we're on login page
  // In Next.js, we can't easily get pathname in layout, so we check via a different method
  // The middleware already protects /admin/* routes except /admin/login
  // So if we get here and there's no admin, we're likely on login (which shouldn't use this layout)
  // But to be safe, we'll check admin and apply layout only if authenticated
  
  const admin = await getCurrentAdmin()

  // If no admin, this might be login page - return children without admin layout
  // The middleware already handles redirects for protected routes
  if (!admin) {
    // This should only happen for /admin/login
    // Return children without admin layout
    return <>{children}</>
  }

  // Apply admin dashboard layout for authenticated routes
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AdminHeader admin={admin} />
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
