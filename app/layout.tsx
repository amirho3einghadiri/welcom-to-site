import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'har-bor - Free Website Design & Annual Support Plans',
  description: 'Get a professional website designed for free. har-bor offers annual support and maintenance plans. Your technical partner for long-term success.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}
