import { useTranslations } from 'next-intl'
import { FiTarget, FiUsers, FiAward, FiHeart } from 'react-icons/fi'

export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Har-Bor</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Your technical safe harbor for website support and design
            </p>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none mb-16">
            <p className="text-xl leading-relaxed mb-6">
              At Har-Bor, we believe that every business deserves a reliable technical partner. 
              We provide annual website support plans that act as a safe harbor for your digital presence, 
              ensuring your website remains secure, fast, and always up-to-date.
            </p>
            <p className="mb-6">
              What sets us apart is our commitment to including complete website design and development 
              with every annual plan. No hidden costs, no surprises—just comprehensive support that 
              grows with your business.
            </p>
            <p>
              Our team of expert developers, designers, and support specialists work around the clock 
              to ensure your website is not just functional, but thriving. From performance optimization 
              to security monitoring, we handle the technical complexities so you can focus on what 
              matters most—running your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <StatCard icon={<FiTarget className="w-8 h-8" />} number="500+" label="Projects Delivered" />
            <StatCard icon={<FiUsers className="w-8 h-8" />} number="300+" label="Happy Clients" />
            <StatCard icon={<FiAward className="w-8 h-8" />} number="10+" label="Years Experience" />
            <StatCard icon={<FiHeart className="w-8 h-8" />} number="99.9%" label="Uptime SLA" />
          </div>

          <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-4 text-center">Our Mission</h2>
            <p className="text-lg text-center text-gray-700 dark:text-gray-300">
              To provide businesses with reliable, scalable, and comprehensive website support 
              that acts as their technical safe harbor, enabling them to navigate the digital 
              landscape with confidence and peace of mind.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, number, label }: { icon: React.ReactNode; number: string; label: string }) {
  return (
    <div className="text-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
      <div className="text-primary-600 dark:text-primary-400 mb-4 flex justify-center">
        {icon}
      </div>
      <div className="text-3xl font-bold mb-2">{number}</div>
      <div className="text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  )
}

