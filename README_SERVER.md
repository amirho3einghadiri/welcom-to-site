# Server Setup Instructions

## Overview

This project uses a custom Node.js server that combines Next.js with Socket.io for real-time chat functionality.

## File Structure

- `server.ts` - Main server entry point (runs Next.js + Socket.io)
- `server/socket-server.ts` - Socket.io server initialization
- `app/icon.tsx` - Favicon (Next.js 14 automatic favicon)

## Scripts

### Development
```bash
npm run dev
```
Runs the custom server in development mode with hot reload.

### Production Build
```bash
npm run build
```
Builds the Next.js application for production.

### Production Start
```bash
npm run start
```
Starts the production server with Socket.io support.

## Environment Variables

- `NODE_ENV` - Set to `production` for production mode
- `PORT` - Server port (default: 3000)
- `HOSTNAME` - Server hostname (default: localhost)
- `NEXT_PUBLIC_APP_URL` - Public URL for CORS (default: http://localhost:3000)
- `JWT_SECRET` - Secret key for JWT tokens
- `DATABASE_URL` - Prisma database connection string

## How It Works

1. The custom server (`server.ts`) creates an HTTP server
2. Next.js is initialized and handles all HTTP requests
3. Socket.io is attached to the same HTTP server
4. Socket.io handles WebSocket connections at `/api/socket`

## Testing

1. **Start development server:**
   ```bash
   npm run dev
   ```

2. **Verify favicon:**
   - Visit `http://localhost:3000/favicon.ico` - should return 200
   - Browser should display the anchor (⚓) icon

3. **Verify admin login:**
   - Visit `http://localhost:3000/admin/login` - should return 200
   - Login should work without redirect loops

4. **Verify Socket.io:**
   - Open browser console
   - Socket.io should connect automatically when chat widget opens
   - Check Network tab for WebSocket connection to `/api/socket`

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, set a different port:
```bash
PORT=3001 npm run dev
```

### Socket.io Not Connecting
- Ensure the custom server is running (not `next dev`)
- Check that `/api/socket` route is accessible
- Verify CORS settings in `server/socket-server.ts`

### Favicon Not Showing
- Clear browser cache
- Check that `app/icon.tsx` exists
- Next.js 14 automatically serves favicon from `app/icon.tsx`

