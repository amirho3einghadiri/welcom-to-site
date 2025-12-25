// Structured data for support plans
// This can be used to sync with database or as fallback

export interface PlanFeature {
  id: string
  name: string
  description?: string
}

export interface Plan {
  id: string
  slug: string
  name: string
  price: number // in cents
  currency: string
  popular: boolean
  description: string
  features: string[]
}

export const PLANS: Plan[] = [
  {
    id: 'safe-harbor',
    slug: 'safe-harbor',
    name: 'Safe Harbor',
    price: 79900, // €799
    currency: 'EUR',
    popular: false,
    description: 'Perfect for small businesses getting started',
    features: [
      'Free Website Design & Development',
      'Annual Support & Maintenance',
      'Regular Updates',
      'Security Monitoring',
      'Daily Backups',
    ],
  },
  {
    id: 'business-harbor',
    slug: 'business-harbor',
    name: 'Business Harbor',
    price: 149900, // €1,499
    currency: 'EUR',
    popular: true,
    description: 'Most popular choice for growing businesses',
    features: [
      'Free Website Design & Development',
      'Annual Support & Maintenance',
      'Regular Updates',
      'Security Monitoring',
      'Daily Backups',
      'Performance Optimization',
      'Priority Support',
    ],
  },
  {
    id: 'enterprise-harbor',
    slug: 'enterprise-harbor',
    name: 'Enterprise Harbor',
    price: 299900, // €2,999
    currency: 'EUR',
    popular: false,
    description: 'For enterprises requiring premium support',
    features: [
      'Free Website Design & Development',
      'Annual Support & Maintenance',
      'Regular Updates',
      'Security Monitoring',
      'Daily Backups',
      'Performance Optimization',
      'Priority Support',
      'Dedicated Account Manager',
      'Custom Feature Development',
    ],
  },
]

