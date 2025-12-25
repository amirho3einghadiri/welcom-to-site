'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/lib/routing'
import { FiCheck } from 'react-icons/fi'

interface PlanFeatures {
  safeHarbor: string[]
  businessHarbor: string[]
  enterpriseHarbor: string[]
}

export function PricingPlans() {
  const t = useTranslations('pricing')
  
  const plans = [
    {
      slug: 'safe-harbor',
      name: t('safeHarbor.name'),
      price: t('safeHarbor.price'),
      period: t('safeHarbor.period'),
      description: t('safeHarbor.description'),
      popular: false,
      features: [
        t('features.websiteDesign'),
        t('features.annualSupport'),
        t('features.updates'),
        t('features.security'),
        t('features.backups'),
      ],
    },
    {
      slug: 'business-harbor',
      name: t('businessHarbor.name'),
      price: t('businessHarbor.price'),
      period: t('businessHarbor.period'),
      description: t('businessHarbor.description'),
      popular: true,
      features: [
        t('features.websiteDesign'),
        t('features.annualSupport'),
        t('features.updates'),
        t('features.security'),
        t('features.backups'),
        t('features.performance'),
        t('features.prioritySupport'),
      ],
    },
    {
      slug: 'enterprise-harbor',
      name: t('enterpriseHarbor.name'),
      price: t('enterpriseHarbor.price'),
      period: t('enterpriseHarbor.period'),
      description: t('enterpriseHarbor.description'),
      popular: false,
      features: [
        t('features.websiteDesign'),
        t('features.annualSupport'),
        t('features.updates'),
        t('features.security'),
        t('features.backups'),
        t('features.performance'),
        t('features.prioritySupport'),
        t('features.dedicatedManager'),
        t('features.customFeatures'),
      ],
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {plans.map((plan) => (
        <div
          key={plan.slug}
          className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 ${
            plan.popular
              ? 'border-2 border-primary-600 dark:border-primary-400 transform scale-105'
              : 'border border-gray-200 dark:border-gray-700'
          }`}
        >
          {plan.popular && (
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                {t('businessHarbor.popular')}
              </span>
            </div>
          )}
          
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-gray-600 dark:text-gray-400">{plan.period}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{plan.description}</p>
          </div>

          <ul className="space-y-3 mb-8">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <FiCheck className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>

          <Link
            href={`/contact?plan=${plan.slug}`}
            className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
              plan.popular
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {t('cta')}
          </Link>
        </div>
      ))}
    </div>
  )
}

