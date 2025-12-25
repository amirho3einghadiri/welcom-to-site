import { Link } from '@/lib/routing'
import { FiShield, FiZap, FiCode, FiLock, FiCloud, FiHeadphones } from 'react-icons/fi'

export default function ServicesPage() {

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Services & Support</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Comprehensive annual support plans designed to keep your website running smoothly
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <ServiceCard
            icon={<FiCode className="w-8 h-8" />}
            title="Website Design & Development"
            description="Complete website design and development included with every annual plan. Modern, responsive, and SEO-optimized."
          />
          <ServiceCard
            icon={<FiZap className="w-8 h-8" />}
            title="Performance Optimization"
            description="Regular performance audits and optimizations to ensure your website loads fast and provides an excellent user experience."
          />
          <ServiceCard
            icon={<FiShield className="w-8 h-8" />}
            title="Security Monitoring"
            description="24/7 security monitoring and protection against vulnerabilities, malware, and unauthorized access."
          />
          <ServiceCard
            icon={<FiCloud className="w-8 h-8" />}
            title="Daily Backups"
            description="Automated daily backups ensure your data is safe. Quick restore options available when needed."
          />
          <ServiceCard
            icon={<FiLock className="w-8 h-8" />}
            title="SSL Certificates"
            description="Free SSL certificates included to keep your website secure and trusted by search engines and users."
          />
          <ServiceCard
            icon={<FiHeadphones className="w-8 h-8" />}
            title="Priority Support"
            description="Dedicated support channels with fast response times. Priority support available on Business and Enterprise plans."
          />
        </div>

        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Choose the annual support plan that fits your business needs
          </p>
          <Link
            href="/#pricing"
            className="inline-block px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            View Pricing Plans
          </Link>
        </div>
      </div>
    </div>
  )
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-primary-600 dark:text-primary-400 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}

