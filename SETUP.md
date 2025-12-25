# Setup Guide

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env` file:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/harbor?schema=public"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

3. **Initialize database**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## Database Setup

### Using PostgreSQL

1. Install PostgreSQL
2. Create a database:
   ```sql
   CREATE DATABASE harbor;
   ```
3. Update `DATABASE_URL` in `.env`
4. Run migrations:
   ```bash
   npm run db:push
   ```

### Using Prisma Studio

View and edit data:
```bash
npm run db:studio
```

## Socket.io Setup

The chat feature requires a WebSocket server. Options:

### Option 1: Separate Socket.io Server (Recommended)

Run Socket.io as a separate service:
```bash
# In a separate terminal
node server/index.ts
```

### Option 2: Managed Service

Use Pusher, Ably, or similar:
- Update `NEXT_PUBLIC_SOCKET_URL` in `.env`
- Update `ChatWidget` component to use the service

### Option 3: Custom Server

For platforms that support custom servers, use `server/index.ts`.

## Production Deployment

1. Set environment variables on your platform
2. Run database migrations:
   ```bash
   npm run db:push
   ```
3. Build the application:
   ```bash
   npm run build
   ```
4. Start production server:
   ```bash
   npm start
   ```

## Troubleshooting

### Database connection errors
- Verify `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Check database permissions

### i18n routing issues
- Clear `.next` cache: `rm -rf .next`
- Verify locale files exist in `messages/`

### Socket.io connection issues
- Check `NEXT_PUBLIC_SOCKET_URL` is set correctly
- Verify Socket.io server is running (if using custom server)
- Check browser console for WebSocket errors

