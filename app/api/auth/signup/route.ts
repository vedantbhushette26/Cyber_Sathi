import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';
import { checkRateLimit, getClientKey } from '@/lib/rateLimit';

export async function POST(req: Request) {
  try {
    const retryAfter = checkRateLimit(`signup:${getClientKey(req)}`, 5, 60 * 60 * 1000);
    if (retryAfter) {
      return NextResponse.json({ error: 'Too many signup attempts' }, { status: 429, headers: { 'Retry-After': String(retryAfter) } });
    }
    const { email, password, name } = await req.json();

    if (typeof email !== 'string' || typeof password !== 'string' || email.length > 320 || password.length < 12 || password.length > 200) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);

    const newUser = await prisma.user.create({
      data: {
        email,
        name: name || email.split('@')[0],
        passwordHash,
        role: 'USER',
      },
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
      },
    });

    return response;
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
