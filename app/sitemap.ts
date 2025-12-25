import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://har-bor.org'

  // Get all published case studies
  const caseStudies = await prisma.caseStudy.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
  })

  // Static routes
  const routes = [
    '',
    '/about',
    '/services',
    '/portfolio',
    '/contact',
    '/comparison',
  ]

  const locales = ['en', 'fr', 'ar']

  const sitemapEntries: MetadataRoute.Sitemap = []

  // Add static routes for each locale
  for (const locale of locales) {
    for (const route of routes) {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1 : 0.8,
      })
    }

    // Add case study pages
    for (const study of caseStudies) {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/portfolio/${study.slug}`,
        lastModified: study.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  }

  return sitemapEntries
}

