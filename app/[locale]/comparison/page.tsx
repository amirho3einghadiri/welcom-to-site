import { getTranslations } from 'next-intl/server'
import { PricingPlans } from '@/components/PricingPlans'
import { FiCheck, FiX } from 'react-icons/fi'

export default async function ComparisonPage() {
  const t = await getTranslations('pricing')

  const comparisonData = [
    { feature: t('features.websiteDesign'), safeHarbor: true, businessHarbor: true, enterpriseHarbor: true },
    { feature: t('features.annualSupport'), safeHarbor: true, businessHarbor: true, enterpriseHarbor: true },
    { feature: t('features.updates'), safeHarbor: true, businessHarbor: true, enterpriseHarbor: true },
    { feature: t('features.security'), safeHarbor: true, businessHarbor: true, enterpriseHarbor: true },
    { feature: t('features.backups'), safeHarbor: true, businessHarbor: true, enterpriseHarbor: true },
    { feature: t('features.performance'), safeHarbor: false, businessHarbor: true, enterpriseHarbor: true },
    { feature: t('features.prioritySupport'), safeHarbor: false, businessHarbor: true, enterpriseHarbor: true },
    { feature: t('features.dedicatedManager'), safeHarbor: false, businessHarbor: false, enterpriseHarbor: true },
    { feature: t('features.customFeatures'), safeHarbor: false, businessHarbor: false, enterpriseHarbor: true },
  ]

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Har-Bor vs Agencies</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              See why annual support plans beat traditional agency models
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-16">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold">Har-Bor</th>
                    <th className="px-6 py-4 text-center font-semibold">Traditional Agencies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  <tr>
                    <td className="px-6 py-4">Free Website Design Included</td>
                    <td className="px-6 py-4 text-center text-primary-600 dark:text-primary-400">
                      <FiCheck className="inline w-5 h-5" />
                    </td>
                    <td className="px-6 py-4 text-center text-gray-400">
                      <FiX className="inline w-5 h-5" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">Predictable Annual Pricing</td>
                    <td className="px-6 py-4 text-center text-primary-600 dark:text-primary-400">
                      <FiCheck className="inline w-5 h-5" />
                    </td>
                    <td className="px-6 py-4 text-center text-gray-400">
                      <FiX className="inline w-5 h-5" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">No Hourly Billing</td>
                    <td className="px-6 py-4 text-center text-primary-600 dark:text-primary-400">
                      <FiCheck className="inline w-5 h-5" />
                    </td>
                    <td className="px-6 py-4 text-center text-gray-400">
                      <FiX className="inline w-5 h-5" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">24/7 Support</td>
                    <td className="px-6 py-4 text-center text-primary-600 dark:text-primary-400">
                      <FiCheck className="inline w-5 h-5" />
                    </td>
                    <td className="px-6 py-4 text-center text-gray-400">
                      <FiX className="inline w-5 h-5" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">Comprehensive Annual Plans</td>
                    <td className="px-6 py-4 text-center text-primary-600 dark:text-primary-400">
                      <FiCheck className="inline w-5 h-5" />
                    </td>
                    <td className="px-6 py-4 text-center text-gray-400">
                      <FiX className="inline w-5 h-5" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">Compare Our Plans</h2>
            <PricingPlans />
          </div>
        </div>
      </div>
    </div>
  )
}

