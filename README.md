# Har-Bor - B2B Agency Website with Support Platform

A production-ready, multilingual Next.js website for selling annual website support plans with free website design.

## Features

- ✅ **Multilingual Support**: English, French, Arabic (with RTL support)
- ✅ **Dark/Light Mode**: System preference detection + manual toggle
- ✅ **Pricing Plans**: Three annual support plans (Safe Harbor, Business Harbor, Enterprise Harbor)
- ✅ **Live Support Chat**: Socket.io integration for real-time chat
- ✅ **Contact Forms**: Lead capture with Prisma database
- ✅ **Marketing Pages**: Home, Services, Portfolio, About, Contact, Comparison
- ✅ **Modern UI**: Tailwind CSS with purple theme, responsive design

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **i18n**: next-intl
- **Real-time**: Socket.io
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd harbor
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit `.env` and add your database connection:
```
DATABASE_URL="postgresql://user:password@localhost:5432/harbor?schema=public"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. Set up the database
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push
```

5. (Optional) Seed initial data
You may want to seed support plans:
```typescript
// Create a script or use Prisma Studio
npm run db:studio
```

6. (Optional) Seed initial data
```bash
npm run db:seed
```

7. Run the development server
```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

**Note on Socket.io**: Next.js App Router doesn't support WebSockets in API routes. The included Socket.io server (`server/index.ts`) can be used as a reference, but for production you should:
- Run Socket.io as a separate service
- Use a managed WebSocket service (Pusher, Ably, etc.)
- Deploy with a platform that supports custom servers

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── [locale]/          # Localized routes
│   │   ├── page.tsx       # Home page
│   │   ├── services/      # Services page
│   │   ├── portfolio/     # Portfolio page
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact page
│   │   └── comparison/    # Comparison page
│   ├── api/               # API routes
│   │   └── contact/       # Contact form endpoint
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ChatWidget.tsx
│   ├── ContactForm.tsx
│   ├── PricingPlans.tsx
│   ├── ThemeToggle.tsx
│   └── LanguageSwitcher.tsx
├── lib/                   # Utilities
│   ├── prisma.ts          # Prisma client
│   ├── theme.tsx          # Theme provider
│   ├── i18n.ts            # i18n configuration
│   └── routing.ts         # Routing configuration
├── messages/              # Translation files
│   ├── en.json
│   ├── fr.json
│   └── ar.json
├── prisma/
│   └── schema.prisma      # Database schema
├── server/                # Socket.io server (optional)
│   ├── index.ts           # Custom server
│   └── socket-server.ts   # Socket.io logic
└── middleware.ts          # Next.js middleware for i18n
```

## Database Schema

The Prisma schema includes:
- **User**: For future authentication
- **Lead**: Contact form submissions
- **SupportPlan**: Pricing plans configuration
- **ChatSession**: Live chat sessions
- **ChatMessage**: Chat messages
- **Testimonial**: Client testimonials
- **CaseStudy**: Portfolio case studies

## Socket.io Setup

Socket.io requires a custom server setup. The included `server/index.ts` shows how to integrate Socket.io with Next.js. For production, consider:

1. Running Socket.io as a separate service
2. Using a managed solution (Pusher, Ably)
3. Using a serverless WebSocket service
4. Custom server deployment

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/harbor?schema=public"

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_SOCKET_URL="/api/socket"

# Optional: NextAuth (for future use)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:studio` - Open Prisma Studio
- `npm run db:generate` - Generate Prisma client

## Deployment

1. Set up PostgreSQL database (production)
2. Update `DATABASE_URL` in environment variables
3. Run `npm run db:push` to apply schema
4. Build the application: `npm run build`
5. Deploy to your hosting platform (Vercel, Railway, etc.)

## License

Private - All rights reserved

