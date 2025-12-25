import { prisma } from '@/lib/prisma'
import { Link } from '@/lib/routing'
import { getTranslations } from 'next-intl/server'

export default async function PortfolioPage() {
  const t = await getTranslations('portfolio')
  const caseStudies = await prisma.caseStudy.findMany({
    where: { published: true },
    orderBy: { featured: 'desc' },
  })

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('title')}</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {t('subtitle')}
          </p>
        </div>

        {caseStudies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              {t('noStudies')}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.map((study) => (
                <Link
                  key={study.id}
                  href={`/portfolio/${study.slug}`}
                  className="group bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {study.image && (
                    <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    </div>
                  )}
                  {!study.image && (
                    <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600"></div>
                  )}
                  <div className="p-6">
                    {study.industry && (
                      <span className="text-sm text-primary-600 dark:text-primary-400 font-semibold">
                        {study.industry}
                      </span>
                    )}
                    {study.featured && (
                      <span className="ml-2 text-xs px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 rounded">
                        Featured
                      </span>
                    )}
                    <h3 className="text-xl font-bold mt-2 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{study.company}</p>
                    <p className="text-gray-700 dark:text-gray-300 line-clamp-3">
                      {study.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                {t('ctaText')}
              </p>
              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                {t('ctaButton')}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
