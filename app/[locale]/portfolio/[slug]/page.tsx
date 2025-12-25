import { prisma } from '@/lib/prisma'
import { Link } from '@/lib/routing'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { FiArrowLeft, FiCheckCircle, FiTrendingUp } from 'react-icons/fi'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: { slug: string; locale: string }
}) {
  const caseStudy = await prisma.caseStudy.findUnique({
    where: { slug: params.slug },
  })

  if (!caseStudy || !caseStudy.published) {
    notFound()
  }

  const t = await getTranslations('portfolio')

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-8"
        >
          <FiArrowLeft className="w-4 h-4" />
          {t('backToPortfolio')}
        </Link>

        <article className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-8">
            {caseStudy.industry && (
              <span className="inline-block px-3 py-1 text-sm font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full mb-4">
                {caseStudy.industry}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{caseStudy.title}</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              {caseStudy.company}
            </p>
            {caseStudy.image && (
              <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg overflow-hidden mb-8">
                <div className="w-full h-full bg-black/20" />
              </div>
            )}
          </header>

          {/* Description */}
          <section className="prose prose-lg dark:prose-invert max-w-none mb-12">
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
              {caseStudy.description}
            </p>
          </section>

          {/* Challenge */}
          {caseStudy.challenge && (
            <section className="mb-12 bg-gray-50 dark:bg-gray-800 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <FiCheckCircle className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                {t('challenge')}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {caseStudy.challenge}
              </p>
            </section>
          )}

          {/* Solution */}
          {caseStudy.solution && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">{t('solution')}</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {caseStudy.solution}
              </p>
            </section>
          )}

          {/* Results */}
          {caseStudy.results && (
            <section className="mb-12 bg-primary-50 dark:bg-primary-900/20 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <FiTrendingUp className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                {t('results')}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {caseStudy.results}
              </p>
            </section>
          )}

          {/* CTA */}
          <div className="mt-16 text-center bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">{t('ctaTitle')}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t('ctaDescription')}
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              {t('ctaButton')}
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}

