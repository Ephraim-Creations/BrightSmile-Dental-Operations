import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { loadStore } from '@/lib/store';

export async function GET(req: NextRequest) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized', message: 'Admin authentication required.' },
      { status: 401 }
    );
  }

  try {
    const store = await loadStore();
    const appts = store.appointments;
    return NextResponse.json({
      success: true,
      stats: {
        total: appts.length,
        pending: appts.filter((a) => a.status === 'pending').length,
        confirmed: appts.filter((a) => a.status === 'confirmed').length,
        completed: appts.filter((a) => a.status === 'completed').length,
        cancelled: appts.filter((a) => a.status === 'cancelled').length,
      },
    });
  } catch (error) {
    console.error('[GET /api/appointments/stats] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch appointment statistics' },
      { status: 500 }
    );
  }
}
