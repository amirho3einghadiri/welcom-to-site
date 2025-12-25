# har-bor Project Runbook

## Quick Start Commands

### 1. Clean
```bash
# Remove Next.js cache and build artifacts
npm run clean

# Or manually (Windows PowerShell)
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
```

### 2. Install
```bash
# Install dependencies
npm install
```

### 3. Prisma Sync
```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database (creates/updates tables)
npm run db:push

# Reset admin credentials (creates/updates admin user)
npm run admin:reset
```

### 4. Dev Run
```bash
# Start development server (Next.js + Socket.io)
npm run dev
```

The server will start on `http://localhost:3000` with:
- Next.js App Router
- Socket.io at `/api/socket`
- Hot reload enabled

### 5. Production Run
```bash
# Build the application
npm run build

# Start production server
npm run start
```

## Project Structure

- **Entry Point**: `server.ts` (TypeScript, uses `tsx` to run)
- **Socket.io Server**: `server/socket-server.ts`
- **Root Layout**: `app/layout.tsx` (contains `<html><body>`)
- **Locale Layout**: `app/[locale]/layout.tsx` (wrapper only, no html/body)
- **Admin Routes**: `app/admin/*` (English-only, protected by middleware)
- **Public Routes**: `app/[locale]/*` (multilingual: en, fr, ar)

## Default Admin Credentials

- **Email**: `admin@har-bor.org`
- **Password**: `ChangeMe123!`

To reset admin credentials:
```bash
npm run admin:reset
```

## Environment Variables

Create a `.env` file with:

```env
# Database
DATABASE_URL="mysql://user:password@localhost:3306/harbor?charset=utf8mb4"

# JWT Secret (change in production!)
JWT_SECRET="your-secret-key-change-in-production"

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Server
PORT=3000
HOSTNAME=0.0.0.0
```

## Troubleshooting

### Build Fails
1. Clean cache: `npm run clean`
2. Regenerate Prisma: `npm run db:generate`
3. Rebuild: `npm run build`

### Admin Login Fails
1. Reset admin: `npm run admin:reset`
2. Check server logs for `[LOGIN]` messages
3. Verify DATABASE_URL is correct

### Socket.io Not Connecting
1. Ensure custom server is running (`npm run dev`, not `next dev`)
2. Check that `/api/socket` route is accessible
3. Verify CORS settings in `server/socket-server.ts`

### Port Already in Use
```bash
# Windows PowerShell
$env:PORT=3001; npm run dev

# Or modify .env
PORT=3001
```

## Development Workflow

1. **Start Development**:
   ```bash
   npm run dev
   ```

2. **Access Admin Panel**:
   - Login: http://localhost:3000/admin/login
   - Dashboard: http://localhost:3000/admin

3. **Access Public Site**:
   - English: http://localhost:3000/en
   - French: http://localhost:3000/fr
   - Arabic: http://localhost:3000/ar

4. **Database Management**:
   - Studio: `npm run db:studio`
   - Seed: `npm run db:seed`

## Production Deployment

1. Set environment variables
2. Build: `npm run build`
3. Start: `npm run start`

The production server runs on Node.js with `tsx` for TypeScript execution.
