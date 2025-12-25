import { prisma } from '@/lib/prisma'
import { getCurrentAdmin } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { FiEdit, FiDollarSign } from 'react-icons/fi'

export const runtime = 'nodejs'

export default async function AdminPlansPage() {
  const admin = await getCurrentAdmin()
  if (!admin) {
    redirect('/admin/login')
  }

  const plans = await prisma.supportPlan.findMany({
    orderBy: { price: 'asc' },
  })

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
    }).format(price / 100)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Support Plans
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage annual support and maintenance plans
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-2 ${
              plan.popular
                ? 'border-purple-500 dark:border-purple-400'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            {plan.popular && (
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-semibold bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 rounded-full">
                  Most Popular
                </span>
              </div>
            )}

            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {plan.name}
              </h3>
              <FiDollarSign className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>

            <div className="mb-6">
              <div className="text-4xl font-bold text-gray-900 dark:text-white">
                {formatPrice(plan.price, plan.currency)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                per year
              </div>
            </div>

            {plan.description && (
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {plan.description}
              </p>
            )}

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                Features:
              </h4>
              <ul className="space-y-2">
                {Array.isArray(plan.features) &&
                  (plan.features as Array<{ name: string; included: boolean }>)
                    .filter((f) => f.included)
                    .slice(0, 5)
                    .map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                      >
                        <span className="text-green-500 mt-0.5">✓</span>
                        {feature.name}
                      </li>
                    ))}
              </ul>
              {(plan.features as Array<{ name: string; included: boolean }>).filter(
                (f) => f.included
              ).length > 5 && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  +{' '}
                  {(plan.features as Array<{ name: string; included: boolean }>).filter(
                    (f) => f.included
                  ).length - 5}{' '}
                  more features
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <span
                className={`text-sm px-3 py-1 rounded-full ${
                  plan.active
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                }`}
              >
                {plan.active ? 'Active' : 'Inactive'}
              </span>
              <Link
                href={`/admin/plans/${plan.id}`}
                className="text-purple-600 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 flex items-center gap-1 text-sm font-medium"
              >
                <FiEdit className="w-4 h-4" />
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

