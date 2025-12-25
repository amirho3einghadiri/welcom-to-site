import { getTranslations } from 'next-intl/server'
import { PricingPlans } from '@/components/PricingPlans'
import { Link } from '@/lib/routing'
import { prisma } from '@/lib/prisma'
import {
  FiShield,
  FiTrendingUp,
  FiCode,
  FiLayers,
  FiCheckCircle,
  FiUsers,
  FiZap,
  FiGlobe,
  FiStar,
  FiArrowRight,
} from 'react-icons/fi'

type TestimonialType = Awaited<ReturnType<typeof prisma.testimonial.findMany>>[0]
type CaseStudyType = Awaited<ReturnType<typeof prisma.caseStudy.findMany>>[0]

export default async function HomePage() {
  const t = await getTranslations('home')

  // Fetch featured testimonials and case studies
  const [testimonials, caseStudies] = await Promise.all([
    prisma.testimonial.findMany({
      where: { active: true, featured: true },
      take: 3,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.caseStudy.findMany({
      where: { published: true, featured: true },
      take: 3,
      orderBy: { createdAt: 'desc' },
    }),
  ])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-6">
              {t('hero.badge')}
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              {t('title')}
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-primary-100 font-light">
              {t('subtitle')}
            </p>
            <p className="text-lg mb-10 text-primary-200 max-w-2xl mx-auto">
              {t('heroDescription')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
              >
                {t('cta')}
              </Link>
              <Link
                href="#pricing"
                className="px-8 py-4 bg-primary-700 text-white rounded-lg font-semibold hover:bg-primary-600 transition-all border-2 border-white/20"
              >
                {t('ctaSecondary')}
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <FiCheckCircle className="w-5 h-5" />
                <span>100% Free Website Design</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCheckCircle className="w-5 h-5" />
                <span>Annual Support Plans</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCheckCircle className="w-5 h-5" />
                <span>No Hidden Fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard
              number="50+"
              label={t('stats.projects')}
              icon={<FiCode className="w-8 h-8" />}
            />
            <StatCard
              number="100%"
              label={t('stats.satisfaction')}
              icon={<FiStar className="w-8 h-8" />}
            />
            <StatCard
              number="24/7"
              label={t('stats.support')}
              icon={<FiZap className="w-8 h-8" />}
            />
            <StatCard
              number="3"
              label={t('stats.languages')}
              icon={<FiGlobe className="w-8 h-8" />}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('features.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t('features.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<FiShield className="w-8 h-8" />}
              title={t('features.freeDesign.title')}
              description={t('features.freeDesign.description')}
            />
            <FeatureCard
              icon={<FiTrendingUp className="w-8 h-8" />}
              title={t('features.annualSupport.title')}
              description={t('features.annualSupport.description')}
            />
            <FeatureCard
              icon={<FiCode className="w-8 h-8" />}
              title={t('features.technicalExpertise.title')}
              description={t('features.technicalExpertise.description')}
            />
            <FeatureCard
              icon={<FiLayers className="w-8 h-8" />}
              title={t('features.scalable.title')}
              description={t('features.scalable.description')}
            />
          </div>
        </div>
      </section>

      


      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('testimonials.title')}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                {t('testimonials.subtitle')}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {testimonials.map((testimonial: TestimonialType) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Case Studies Preview */}
      {caseStudies.length > 0 && (
        <section className="py-20 bg-white dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t('caseStudies.title')}
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  {t('caseStudies.subtitle')}
                </p>
              </div>
              <Link
                href="/portfolio"
                className="hidden md:flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold"
              >
                {t('caseStudies.viewAll')}
                <FiArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {caseStudies.map((study: CaseStudyType) => (
                <CaseStudyCard key={study.id} study={study} />
              ))}
            </div>
            <div className="text-center mt-12 md:hidden">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold"
              >
                {t('caseStudies.viewAll')}
                <FiArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('plans.title')}</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t('plans.subtitle')}
            </p>
          </div>
          <PricingPlans />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('howItWorks.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {t('howItWorks.subtitle')}
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <StepCard
                number="1"
                title={t('howItWorks.step1.title')}
                description={t('howItWorks.step1.description')}
              />
              <StepCard
                number="2"
                title={t('howItWorks.step2.title')}
                description={t('howItWorks.step2.description')}
              />
              <StepCard
                number="3"
                title={t('howItWorks.step3.title')}
                description={t('howItWorks.step3.description')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('finalCta.title')}
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              {t('finalCta.description')}
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
            >
              {t('finalCta.button')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
      <div className="text-primary-600 dark:text-primary-400 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}

function StatCard({ number, label, icon }: { number: string; label: string; icon: React.ReactNode }) {
  return (
    <div className="text-center">
      <div className="text-primary-600 dark:text-primary-400 mb-2 flex justify-center">
        {icon}
      </div>
      <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
        {number}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  )
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
        {number}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}

function TestimonialCard({ testimonial }: { testimonial: TestimonialType }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar
            key={i}
            className={`w-5 h-5 ${
              i < (testimonial.rating || 5)
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
      <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
        &quot;{testimonial.content}&quot;
      </p>
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <p className="font-semibold text-gray-900 dark:text-white">
          {testimonial.name}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {testimonial.role && `${testimonial.role}, `}
          {testimonial.company}
        </p>
      </div>
    </div>
  )
}

function CaseStudyCard({ study }: { study: CaseStudyType }) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="group bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all"
    >
      <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600"></div>
      <div className="p-6">
        {study.industry && (
          <span className="text-sm text-primary-600 dark:text-primary-400 font-semibold">
            {study.industry}
          </span>
        )}
        <h3 className="text-xl font-bold mt-2 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {study.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{study.company}</p>
        <p className="text-gray-700 dark:text-gray-300 line-clamp-2">
          {study.description}
        </p>
      </div>
    </Link>
  )
}
