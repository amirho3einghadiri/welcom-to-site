// Note: Next.js API routes don't support WebSockets natively
// This is a placeholder. For production, you should:
// 1. Use a separate Socket.io server (see server/index.ts)
// 2. Or use a service like Pusher, Ably, or Socket.io with a custom server
// 3. Or use Next.js with a custom server setup

import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    { message: 'Socket.io endpoint - use the socket server instead' },
    { status: 200 }
  )
}

// For WebSocket support, use the custom server at server/index.ts
// Or integrate Socket.io at the edge/serverless level using a different approach

