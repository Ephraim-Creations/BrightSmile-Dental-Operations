import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { loadStore, saveStore } from '@/lib/store';

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized', message: 'Admin authentication required.' },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const numericId = Number(id);
    const store = await loadStore();
    const idx = store.services.findIndex((s) => s.id === numericId);

    if (idx === -1) {
      return NextResponse.json({ success: false, error: 'Service not found' }, { status: 404 });
    }

    const body = await req.json();
    const current = store.services[idx];

    store.services[idx] = {
      ...current,
      title: body.title !== undefined ? String(body.title).trim() : current.title,
      description:
        body.description !== undefined ? String(body.description).trim() : current.description,
      price_label:
        body.price_label !== undefined ? String(body.price_label).trim() : current.price_label,
      badge: body.badge !== undefined ? String(body.badge).trim() : current.badge,
      icon_reference:
        body.icon_reference !== undefined
          ? String(body.icon_reference).trim()
          : current.icon_reference,
      image_url:
        body.image_url !== undefined ? String(body.image_url).trim() : current.image_url,
      is_active:
        body.is_active !== undefined ? (body.is_active ? 1 : 0) : current.is_active,
    };

    await saveStore(store);

    return NextResponse.json({
      success: true,
      message: 'Service updated successfully.',
      service: store.services[idx],
    });
  } catch (error) {
    console.error('[PUT /api/services/:id] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update service' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized', message: 'Admin authentication required.' },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const numericId = Number(id);
    const store = await loadStore();
    const idx = store.services.findIndex((s) => s.id === numericId);

    if (idx === -1) {
      return NextResponse.json({ success: false, error: 'Service not found' }, { status: 404 });
    }

    store.services.splice(idx, 1);
    await saveStore(store);

    return NextResponse.json({
      success: true,
      message: 'Service deleted successfully.',
    });
  } catch (error) {
    console.error('[DELETE /api/services/:id] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete service' },
      { status: 500 }
    );
  }
}
