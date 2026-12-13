import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { loadStore, saveStore } from '@/lib/store';

export async function GET() {
  try {
    const store = await loadStore();
    return NextResponse.json({
      success: true,
      settings: store.settings,
    });
  } catch (error) {
    console.error('[GET /api/settings] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve clinic settings' },
      { status: 500 }
    );
  }
}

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
    const store = await loadStore();

    store.settings = {
      ...store.settings,
      clinic_name: body.clinic_name ?? store.settings.clinic_name,
      tagline: body.tagline ?? store.settings.tagline,
      phone: body.phone ?? store.settings.phone,
      secondary_phone: body.secondary_phone ?? store.settings.secondary_phone,
      whatsapp: body.whatsapp ?? store.settings.whatsapp,
      address: body.address ?? store.settings.address,
      working_hours: body.working_hours ?? store.settings.working_hours,
      email: body.email ?? store.settings.email,
      facebook_url: body.facebook_url ?? store.settings.facebook_url,
      announcement: body.announcement ?? store.settings.announcement,
    };

    await saveStore(store);

    return NextResponse.json({
      success: true,
      message: 'Clinic settings updated successfully.',
      settings: store.settings,
    });
  } catch (error) {
    console.error('[PUT /api/settings] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update settings' },
      { status: 500 }
    );
  }
}
