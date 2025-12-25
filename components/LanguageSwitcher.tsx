'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/lib/routing'
import { useTransition } from 'react'

const locales = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
]

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  const switchLocale = (newLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale })
    })
  }

  return (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
      {locales.map((loc) => (
        <button
          key={loc.code}
          onClick={() => switchLocale(loc.code)}
          disabled={isPending}
          className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
            locale === loc.code
              ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
          aria-label={`Switch to ${loc.name}`}
        >
          <span className="mr-1">{loc.flag}</span>
          <span className="hidden sm:inline">{loc.code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}

