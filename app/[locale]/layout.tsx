import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/lib/routing'
import { Providers } from '@/components/Providers'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import dynamic from 'next/dynamic'
import type { Metadata } from 'next'

// Lazy load ChatWidget to improve initial page load
const ChatWidget = dynamic(() => import('@/components/ChatWidget').then(mod => ({ default: mod.ChatWidget })), {
  ssr: false,
  loading: () => null
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://har-bor.org'

  const titles: Record<string, string> = {
    en: 'har-bor - Free Website Design & Annual Support Plans',
    fr: 'har-bor - Conception de Site Web Gratuite & Plans de Support Annuels',
    ar: 'har-bor - تصميم موقع مجاني وخطط دعم سنوية',
  }

  const descriptions: Record<string, string> = {
    en: 'Get a professional website designed for free. har-bor offers annual support and maintenance plans. Your technical partner for long-term success.',
    fr: 'Obtenez un site web professionnel conçu gratuitement. har-bor propose des plans de support et de maintenance annuels. Votre partenaire technique pour un succès à long terme.',
    ar: 'احصل على موقع ويب احترافي مصمم مجانًا. تقدم har-bor خطط دعم وصيانة سنوية. شريكك التقني للنجاح على المدى الطويل.',
  }

  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        fr: '/fr',
        ar: '/ar',
      },
    },
    openGraph: {
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
      url: `${baseUrl}/${locale}`,
      siteName: 'har-bor',
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  
  if (!routing.locales.includes(locale as any)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <div lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
      <Providers>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatWidget />
        </NextIntlClientProvider>
      </Providers>
    </div>
  )
}
