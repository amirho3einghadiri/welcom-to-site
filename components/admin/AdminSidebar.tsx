'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  FiHome,
  FiUsers,
  FiMessageSquare,
  FiBriefcase,
  FiStar,
  FiDollarSign,
  FiSettings,
} from 'react-icons/fi'

const menuItems = [
  { href: '/admin', label: 'Dashboard', icon: FiHome },
  { href: '/admin/leads', label: 'Leads', icon: FiUsers },
  { href: '/admin/chat', label: 'Live Chat', icon: FiMessageSquare },
  { href: '/admin/case-studies', label: 'Case Studies', icon: FiBriefcase },
  { href: '/admin/testimonials', label: 'Testimonials', icon: FiStar },
  { href: '/admin/plans', label: 'Support Plans', icon: FiDollarSign },
  { href: '/admin/settings', label: 'Settings', icon: FiSettings },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-[calc(100vh-73px)]">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname?.startsWith(item.href))

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 font-medium'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

