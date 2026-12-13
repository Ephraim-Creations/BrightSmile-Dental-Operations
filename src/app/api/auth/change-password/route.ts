import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin, hashPassword, verifyPassword } from '@/lib/auth';
import { loadStore, saveStore } from '@/lib/store';

export async function PUT(req: NextRequest) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized', message: 'Admin authentication required.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing Fields',
          message: 'Both current password and new password are required.',
        },
        { status: 400 }
      );
    }

    if (String(newPassword).length < 6) {
      return NextResponse.json(
        {
          success: false,
          error: 'Weak Password',
          message: 'New password must be at least 6 characters long.',
        },
        { status: 400 }
      );
    }

    const store = await loadStore();
    const user = store.users.find((u) => u.id === admin.id);
    if (!user) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    if (!verifyPassword(String(currentPassword), user.password_hash)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid Password',
          message: 'Current password does not match our records.',
        },
        { status: 400 }
      );
    }

    user.password_hash = hashPassword(String(newPassword));
    await saveStore(store);

    return NextResponse.json({
      success: true,
      message: 'Password updated successfully!',
    });
  } catch (error) {
    console.error('[PUT /api/auth/change-password] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update password' },
      { status: 500 }
    );
  }
}
