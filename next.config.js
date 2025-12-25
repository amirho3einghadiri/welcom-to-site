const createNextIntlPlugin = require('next-intl/plugin')

const withNextIntl = createNextIntlPlugin('./lib/i18n.ts')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Improve performance
  swcMinify: true,
  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Webpack config to exclude Node.js-only modules from client-side bundling
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Client-side: exclude Node.js-only modules
      config.resolve.fallback = {
        ...config.resolve.fallback,
        jsonwebtoken: false,
        bcrypt: false,
      }
    }
    return config
  },
}

module.exports = withNextIntl(nextConfig)
