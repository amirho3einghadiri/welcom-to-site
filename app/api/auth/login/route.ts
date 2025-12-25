import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { verifyPassword, generateToken, setAuthCookie } from '@/lib/auth'

export const runtime = 'nodejs'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = loginSchema.parse(body)

    // Debug: Log login attempt (without password)
    console.log('[LOGIN] Attempt for email:', email)

    // Find admin user
    const admin = await prisma.adminUser.findUnique({
      where: { email },
    })

    // Debug: Log user lookup result
    if (!admin) {
      console.log('[LOGIN] User not found:', email)
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    console.log('[LOGIN] User found:', {
      id: admin.id,
      email: admin.email,
      active: admin.active,
      hasPassword: !!admin.password,
      passwordLength: admin.password?.length || 0,
    })

    if (!admin.active) {
      console.log('[LOGIN] User is inactive:', email)
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Verify password
    console.log('[LOGIN] Verifying password...')
    const isValid = await verifyPassword(password, admin.password)
    console.log('[LOGIN] Password verification result:', isValid)

    if (!isValid) {
      console.log('[LOGIN] Invalid password for:', email)
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    console.log('[LOGIN] Success for:', email)

    // Generate token
    const token = generateToken({
      adminId: admin.id,
      email: admin.email,
    })

    // Create response
    const response = NextResponse.json({
      success: true,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
      },
    })

    // Set cookie
    setAuthCookie(token, response)

    return response
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.log('[LOGIN] Validation error:', error.errors)
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    console.error('[LOGIN] Server error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
