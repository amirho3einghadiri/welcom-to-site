import { PrismaClient, ChatMessageSender, LeadSource } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // 1. Create Admin User (always update password to ensure it's correct)
  const hashedPassword = await bcrypt.hash('ChangeMe123!', 10)
  const admin = await prisma.adminUser.upsert({
    where: { email: 'admin@har-bor.org' },
    update: {
      password: hashedPassword,
      active: true,
      name: 'Admin User',
    },
    create: {
      email: 'admin@har-bor.org',
      password: hashedPassword,
      name: 'Admin User',
      active: true,
    },
  })
  console.log('✅ Created/updated admin user:', admin.email)

  // 2. Seed Support Plans
  const safeHarbor = await prisma.supportPlan.upsert({
    where: { slug: 'safe-harbor' },
    update: {},
    create: {
      name: 'Safe Harbor',
      slug: 'safe-harbor',
      price: 79900, // €799 in cents
      currency: 'EUR',
      popular: false,
      description: 'Perfect for small businesses getting started with professional web presence.',
      active: true,
      features: [
        { name: 'Free Website Design & Development', included: true },
        { name: 'Annual Support & Maintenance', included: true },
        { name: 'Regular Security Updates', included: true },
        { name: 'Daily Automated Backups', included: true },
        { name: 'Email Support (48h response)', included: true },
        { name: 'SSL Certificate Management', included: true },
        { name: 'Domain & Hosting Setup', included: true },
        { name: 'Basic SEO Optimization', included: true },
      ],
    },
  })

  const businessHarbor = await prisma.supportPlan.upsert({
    where: { slug: 'business-harbor' },
    update: {},
    create: {
      name: 'Business Harbor',
      slug: 'business-harbor',
      price: 149900, // €1,499 in cents
      currency: 'EUR',
      popular: true,
      description: 'Most popular choice for growing businesses requiring reliable support.',
      active: true,
      features: [
        { name: 'Free Website Design & Development', included: true },
        { name: 'Annual Support & Maintenance', included: true },
        { name: 'Regular Security Updates', included: true },
        { name: 'Daily Automated Backups', included: true },
        { name: 'Priority Email Support (24h response)', included: true },
        { name: 'SSL Certificate Management', included: true },
        { name: 'Domain & Hosting Setup', included: true },
        { name: 'Advanced SEO Optimization', included: true },
        { name: 'Performance Optimization', included: true },
        { name: 'Monthly Analytics Reports', included: true },
        { name: 'Content Updates (up to 10/month)', included: true },
        { name: 'E-commerce Integration Support', included: true },
      ],
    },
  })

  const enterpriseHarbor = await prisma.supportPlan.upsert({
    where: { slug: 'enterprise-harbor' },
    update: {},
    create: {
      name: 'Enterprise Harbor',
      slug: 'enterprise-harbor',
      price: 299900, // €2,999 in cents
      currency: 'EUR',
      popular: false,
      description: 'For enterprises requiring premium support and custom development.',
      active: true,
      features: [
        { name: 'Free Website Design & Development', included: true },
        { name: 'Annual Support & Maintenance', included: true },
        { name: 'Regular Security Updates', included: true },
        { name: 'Daily Automated Backups', included: true },
        { name: '24/7 Priority Support', included: true },
        { name: 'SSL Certificate Management', included: true },
        { name: 'Domain & Hosting Setup', included: true },
        { name: 'Enterprise SEO Strategy', included: true },
        { name: 'Performance Optimization', included: true },
        { name: 'Monthly Analytics Reports', included: true },
        { name: 'Unlimited Content Updates', included: true },
        { name: 'E-commerce Integration Support', included: true },
        { name: 'Dedicated Account Manager', included: true },
        { name: 'Custom Feature Development', included: true },
        { name: 'API Integrations', included: true },
        { name: 'Multi-language Support', included: true },
        { name: 'Advanced Security Monitoring', included: true },
        { name: 'Quarterly Strategy Sessions', included: true },
      ],
    },
  })
  console.log('✅ Seeded support plans')

  // 3. Seed Case Studies (10+ realistic entries)
  const caseStudies = [
    {
      title: 'TechStart Solutions - Modern SaaS Platform',
      slug: 'techstart-solutions-saas-platform',
      company: 'TechStart Solutions',
      industry: 'Technology',
      description: 'A comprehensive redesign and development of a SaaS platform for project management, featuring real-time collaboration, advanced analytics, and seamless integrations.',
      challenge: 'TechStart Solutions needed to modernize their legacy platform, improve user experience, and scale to handle 10x growth. The old system was slow, difficult to maintain, and lacked modern features expected by enterprise clients.',
      solution: 'We rebuilt the platform from the ground up using Next.js 14, implementing a modern design system, real-time features with Socket.io, and a scalable architecture. We migrated all existing data seamlessly and provided comprehensive training.',
      results: 'The new platform reduced load times by 85%, increased user engagement by 200%, and enabled TechStart to onboard 50+ new enterprise clients in the first quarter. Customer satisfaction scores improved from 3.2 to 4.8/5.',
      featured: true,
      published: true,
      publishedAt: new Date('2024-01-15'),
    },
    {
      title: 'GreenLeaf Organics - E-commerce Transformation',
      slug: 'greenleaf-organics-ecommerce',
      company: 'GreenLeaf Organics',
      industry: 'Retail',
      description: 'Complete e-commerce transformation for an organic food retailer, including custom product catalog, inventory management, and multi-payment gateway integration.',
      challenge: 'GreenLeaf Organics was using a basic WordPress site that couldn\'t handle their growing product catalog or provide the shopping experience their customers expected. They needed a scalable solution that could grow with their business.',
      solution: 'We developed a custom e-commerce platform with advanced filtering, personalized recommendations, and seamless checkout. Integrated with their existing inventory system and added multi-language support for international expansion.',
      results: 'Online sales increased by 340% in the first 6 months. Cart abandonment decreased by 45%, and the new platform handles 5x more traffic during peak seasons without performance issues.',
      featured: true,
      published: true,
      publishedAt: new Date('2024-02-20'),
    },
    {
      title: 'MedCare Plus - Healthcare Portal',
      slug: 'medcare-plus-healthcare-portal',
      company: 'MedCare Plus',
      industry: 'Healthcare',
      description: 'HIPAA-compliant patient portal with appointment scheduling, medical records access, and secure messaging between patients and healthcare providers.',
      challenge: 'MedCare Plus needed a secure, compliant platform that could integrate with their existing medical records system while providing an intuitive patient experience. Security and compliance were non-negotiable.',
      solution: 'We built a fully HIPAA-compliant portal with end-to-end encryption, secure authentication, and seamless integration with their EMR system. Implemented strict access controls and audit logging.',
      results: 'Patient portal adoption increased from 12% to 78%. Appointment no-shows decreased by 35%, and administrative staff saved 15 hours per week on appointment management. Full HIPAA compliance maintained.',
      featured: true,
      published: true,
      publishedAt: new Date('2024-03-10'),
    },
    {
      title: 'FinanceFlow - Banking Dashboard',
      slug: 'financeflow-banking-dashboard',
      company: 'FinanceFlow',
      industry: 'Finance',
      description: 'Modern banking dashboard for a fintech startup, featuring real-time transaction monitoring, investment tracking, and financial analytics.',
      challenge: 'FinanceFlow needed a secure, performant dashboard that could handle real-time financial data updates while maintaining bank-level security standards. The previous solution was slow and unreliable.',
      solution: 'We developed a high-performance dashboard using React Server Components, implemented real-time data streaming, and built a robust security layer with multi-factor authentication and encryption.',
      results: 'Page load times improved by 90%. Real-time updates now work flawlessly, and user trust increased significantly. The platform successfully passed all security audits and is now handling 100k+ daily active users.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-04-05'),
    },
    {
      title: 'EduLearn Academy - Learning Management System',
      slug: 'edulearn-academy-lms',
      company: 'EduLearn Academy',
      industry: 'Education',
      description: 'Comprehensive LMS platform for online education, featuring video courses, interactive quizzes, progress tracking, and certificate generation.',
      challenge: 'EduLearn Academy was using multiple disconnected tools that made it difficult for students and instructors to manage courses. They needed a unified platform that could scale to thousands of students.',
      solution: 'We built a custom LMS with video streaming, interactive content, automated assessments, and detailed analytics. Integrated payment processing and certificate generation.',
      results: 'Student enrollment increased by 250%. Course completion rates improved from 45% to 72%. Instructors can now manage 3x more students with the same effort, and the platform supports 50,000+ concurrent users.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-05-12'),
    },
    {
      title: 'RealEstate Pro - Property Management Platform',
      slug: 'realestate-pro-property-management',
      company: 'RealEstate Pro',
      industry: 'Real Estate',
      description: 'Property management platform with listing management, tenant portal, maintenance requests, and financial reporting.',
      challenge: 'RealEstate Pro managed hundreds of properties using spreadsheets and email. They needed a centralized system to streamline operations, improve tenant satisfaction, and reduce administrative overhead.',
      solution: 'We developed a comprehensive property management platform with automated workflows, tenant self-service portal, maintenance tracking, and integrated accounting features.',
      results: 'Administrative time reduced by 60%. Tenant satisfaction scores increased from 3.5 to 4.6/5. Maintenance request response time improved by 75%, and the platform now manages 500+ properties efficiently.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-06-18'),
    },
    {
      title: 'Foodie Express - Restaurant Delivery App',
      slug: 'foodie-express-delivery-app',
      company: 'Foodie Express',
      industry: 'Food & Beverage',
      description: 'Multi-restaurant food delivery platform with real-time order tracking, payment processing, and driver management system.',
      challenge: 'Foodie Express needed to compete with major delivery platforms while maintaining their unique brand identity. They required a scalable solution that could handle peak order volumes.',
      solution: 'We built a custom delivery platform with real-time GPS tracking, automated dispatch, multi-restaurant support, and seamless payment integration. Implemented push notifications and SMS updates.',
      results: 'Order volume increased by 400% in the first year. Average delivery time decreased by 25%. Customer retention improved by 180%, and the platform now handles 10,000+ orders per day.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-07-22'),
    },
    {
      title: 'FitTrack - Fitness App Platform',
      slug: 'fittrack-fitness-platform',
      company: 'FitTrack',
      industry: 'Health & Fitness',
      description: 'Comprehensive fitness tracking platform with workout plans, nutrition tracking, progress analytics, and social features.',
      challenge: 'FitTrack needed to differentiate from generic fitness apps by providing personalized coaching and detailed analytics. They also needed to integrate with various wearable devices.',
      solution: 'We developed a sophisticated fitness platform with AI-powered workout recommendations, comprehensive nutrition tracking, wearable device integration, and social community features.',
      results: 'User engagement increased by 300%. Average user session time doubled. 85% of users report achieving their fitness goals, and the app has a 4.7/5 rating with 50k+ downloads.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-08-30'),
    },
    {
      title: 'LegalEase - Law Firm Management System',
      slug: 'legalease-law-firm-management',
      company: 'LegalEase',
      industry: 'Legal',
      description: 'Case management system for law firms with document management, time tracking, billing, and client portal.',
      challenge: 'LegalEase was using outdated software that couldn\'t handle their growing caseload. They needed a modern system that could improve efficiency and client communication while maintaining strict confidentiality.',
      solution: 'We built a secure case management system with encrypted document storage, automated time tracking, integrated billing, and a secure client portal for case updates and document sharing.',
      results: 'Case processing time reduced by 40%. Billable hours tracking accuracy improved to 99%. Client satisfaction increased significantly, and the firm can now handle 2x more cases with the same team.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-09-15'),
    },
    {
      title: 'Artisan Market - Handmade Goods Marketplace',
      slug: 'artisan-market-marketplace',
      company: 'Artisan Market',
      industry: 'E-commerce',
      description: 'Multi-vendor marketplace platform for handmade and artisan products, featuring vendor management, payment splitting, and review system.',
      challenge: 'Artisan Market needed a platform that could support hundreds of independent sellers while providing a cohesive shopping experience. They also needed fair payment distribution and vendor management tools.',
      solution: 'We developed a custom marketplace with vendor dashboards, automated payment splitting, comprehensive review system, and advanced search/filtering. Implemented seller analytics and inventory management.',
      results: 'Vendor count grew from 50 to 500 in 8 months. Monthly GMV increased by 600%. Average vendor revenue increased by 180%, and customer repeat purchase rate is 65%.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-10-08'),
    },
    {
      title: 'EventMaster - Event Management Platform',
      slug: 'eventmaster-event-management',
      company: 'EventMaster',
      industry: 'Events',
      description: 'Comprehensive event management platform with ticketing, attendee management, check-in system, and post-event analytics.',
      challenge: 'EventMaster was manually managing events using spreadsheets and email. They needed an automated system that could handle large-scale events and provide real-time insights.',
      solution: 'We built a full-featured event platform with QR code ticketing, automated check-in, real-time attendee tracking, and comprehensive analytics. Integrated with payment gateways and email marketing tools.',
      results: 'Event setup time reduced by 70%. Check-in process is now 10x faster. Attendee satisfaction improved, and the platform successfully managed events with 10,000+ attendees.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-11-12'),
    },
    {
      title: 'ConsultPro - Consulting Firm Portal',
      slug: 'consultpro-consulting-portal',
      company: 'ConsultPro',
      industry: 'Consulting',
      description: 'Client portal and project management system for a consulting firm, featuring project tracking, resource allocation, and client collaboration tools.',
      challenge: 'ConsultPro needed better visibility into project progress and resource utilization. Client communication was fragmented across multiple channels, making it difficult to maintain professional relationships.',
      solution: 'We developed a unified portal with project dashboards, resource planning, client collaboration spaces, and automated reporting. Integrated time tracking and invoicing.',
      results: 'Project delivery time improved by 30%. Resource utilization increased by 25%. Client satisfaction scores improved from 4.0 to 4.7/5, and the firm can now manage 50% more projects simultaneously.',
      featured: false,
      published: true,
      publishedAt: new Date('2024-12-01'),
    },
  ]

  for (const caseStudy of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: caseStudy.slug },
      update: {},
      create: caseStudy,
    })
  }
  console.log(`✅ Seeded ${caseStudies.length} case studies`)

  // 4. Seed Testimonials (6 realistic entries)
  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'TechStart Solutions',
      role: 'CEO',
      content: 'har-bor transformed our entire digital presence. The team understood our vision from day one and delivered a platform that exceeded all expectations. The ongoing support has been exceptional - they truly care about our success.',
      rating: 5,
      featured: true,
      active: true,
    },
    {
      name: 'Michael Chen',
      company: 'GreenLeaf Organics',
      role: 'Founder',
      content: 'Working with har-bor was a game-changer for our business. Our e-commerce platform is not only beautiful but incredibly functional. Sales have tripled, and the support team is always there when we need them. Highly recommended!',
      rating: 5,
      featured: true,
      active: true,
    },
    {
      name: 'Dr. Emily Rodriguez',
      company: 'MedCare Plus',
      role: 'Chief Medical Officer',
      content: 'The patient portal har-bor built for us is secure, user-friendly, and has significantly improved our patient engagement. Their attention to compliance and security gave us complete confidence. Outstanding work.',
      rating: 5,
      featured: true,
      active: true,
    },
    {
      name: 'David Thompson',
      company: 'FinanceFlow',
      role: 'CTO',
      content: 'har-bor delivered a high-performance platform that handles our scale perfectly. The technical expertise is evident in every aspect of the solution. We\'ve had zero downtime since launch, which is remarkable.',
      rating: 5,
      featured: false,
      active: true,
    },
    {
      name: 'Lisa Anderson',
      company: 'EduLearn Academy',
      role: 'Director of Operations',
      content: 'Our learning management system has revolutionized how we deliver courses. The platform is intuitive for both students and instructors, and har-bor\'s support team is incredibly responsive. Couldn\'t be happier!',
      rating: 5,
      featured: false,
      active: true,
    },
    {
      name: 'James Wilson',
      company: 'RealEstate Pro',
      role: 'Operations Manager',
      content: 'har-bor streamlined our entire property management workflow. What used to take hours now takes minutes. The tenant portal has improved satisfaction significantly, and the ongoing maintenance keeps everything running smoothly.',
      rating: 5,
      featured: false,
      active: true,
    },
  ]

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({
      data: testimonial,
    })
  }
  console.log(`✅ Seeded ${testimonials.length} testimonials`)

  console.log('🎉 Database seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
