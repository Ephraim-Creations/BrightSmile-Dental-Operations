import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  AUTHORIZED_ADMIN_EMAIL,
  signAdminToken,
  verifyPassword,
} from '@/lib/auth';
import { loadStore } from '@/lib/store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing Credentials',
          message: 'Please provide both email address and administrator password.',
        },
        { status: 400 }
      );
    }

    const normalizedEmail = String(email).toLowerCase().trim();

    if (normalizedEmail !== AUTHORIZED_ADMIN_EMAIL) {
      return NextResponse.json(
        {
          success: false,
          error: 'Access Denied',
          message:
            'You are not authorized to log in as administrator. Access is strictly restricted.',
        },
        { status: 403 }
      );
    }

    const store = await loadStore();
    const user = store.users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!user || !verifyPassword(String(password), user.password_hash)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid Credentials',
          message: 'Incorrect administrator password. Please try again.',
        },
        { status: 401 }
      );
    }

    const publicUser = { id: user.id, email: user.email, role: user.role };
    const token = signAdminToken(publicUser);

    const response = NextResponse.json({
      success: true,
      message: 'Authentication successful. Welcome to Denpedent Dental Care Admin.',
      token,
      user: publicUser,
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('[POST /api/auth/login] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
