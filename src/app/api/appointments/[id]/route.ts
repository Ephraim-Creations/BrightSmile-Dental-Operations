import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { loadStore, saveStore } from '@/lib/store';
import type { AppointmentStatus } from '@/lib/types';

const VALID_STATUSES: AppointmentStatus[] = [
  'pending',
  'confirmed',
  'completed',
  'cancelled',
];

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
    const idx = store.appointments.findIndex((a) => a.id === numericId);

    if (idx === -1) {
      return NextResponse.json({ success: false, error: 'Appointment not found' }, { status: 404 });
    }

    const body = await req.json();
    if (body.status && !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid status',
          message: `Status must be one of: ${VALID_STATUSES.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const current = store.appointments[idx];
    store.appointments[idx] = {
      ...current,
      status: body.status ?? current.status,
      preferred_date: body.preferred_date ?? current.preferred_date,
      preferred_time: body.preferred_time ?? current.preferred_time,
      notes: body.notes !== undefined ? body.notes : current.notes,
      service_requested: body.service_requested ?? current.service_requested,
    };

    await saveStore(store);

    return NextResponse.json({
      success: true,
      message: `Appointment #${numericId} updated successfully.`,
      appointment: store.appointments[idx],
    });
  } catch (error) {
    console.error('[PUT /api/appointments/:id] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update appointment' },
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
    const idx = store.appointments.findIndex((a) => a.id === numericId);

    if (idx === -1) {
      return NextResponse.json({ success: false, error: 'Appointment not found' }, { status: 404 });
    }

    store.appointments.splice(idx, 1);
    await saveStore(store);

    return NextResponse.json({
      success: true,
      message: `Appointment #${numericId} removed successfully.`,
    });
  } catch (error) {
    console.error('[DELETE /api/appointments/:id] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete appointment' },
      { status: 500 }
    );
  }
}
