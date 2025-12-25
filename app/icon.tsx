// Favicon for har-bor.org
// Next.js 14 will automatically use this as the favicon
export default function Icon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#grad)" rx="20" />
      <text
        x="50"
        y="70"
        fontSize="60"
        textAnchor="middle"
        fill="white"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="bold"
      >
        ⚓
      </text>
    </svg>
  )
}
