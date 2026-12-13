import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { loadStore, saveStore } from '@/lib/store';

export async function GET(req: NextRequest) {
  try {
    const store = await loadStore();
    const showAll = req.nextUrl.searchParams.get('all') === 'true';
    const services = showAll
      ? store.services
      : store.services.filter((s) => s.is_active === 1);

    return NextResponse.json({ success: true, services });
  } catch (error) {
    console.error('[GET /api/services] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve services' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized', message: 'Admin authentication required.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { title, description, price_label, badge, icon_reference, image_url, is_active } = body;

    if (!title || !description) {
      return NextResponse.json(
        { success: false, error: 'Title and description are required' },
        { status: 400 }
      );
    }

    const store = await loadStore();
    const newService = {
      id: store.nextServiceId++,
      title: String(title).trim(),
      description: String(description).trim(),
      price_label: price_label ? String(price_label).trim() : '',
      badge: badge ? String(badge).trim() : '',
      icon_reference: icon_reference ? String(icon_reference).trim() : 'Stethoscope',
      image_url:
        image_url && String(image_url).trim()
          ? String(image_url).trim()
          : 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
      is_active: is_active === undefined ? 1 : is_active ? 1 : 0,
      created_at: new Date().toISOString(),
    };

    store.services.push(newService);
    await saveStore(store);

    return NextResponse.json(
      { success: true, message: 'Service created successfully.', service: newService },
      { status: 201 }
    );
  } catch (error) {
    console.error('[POST /api/services] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create service' },
      { status: 500 }
    );
  }
}
