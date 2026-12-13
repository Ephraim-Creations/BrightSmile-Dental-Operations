import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { loadStore, saveStore } from '@/lib/store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      patient_name,
      phone,
      email,
      service_requested,
      preferred_date,
      preferred_time,
      notes,
    } = body;

    if (!patient_name || !phone || !service_requested || !preferred_date) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing Required Fields',
          message:
            'Please provide your name, phone number, service requested, and preferred date.',
        },
        { status: 400 }
      );
    }

    const store = await loadStore();
    const newAppointment = {
      id: store.nextAppointmentId++,
      patient_name: String(patient_name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : null,
      service_requested: String(service_requested).trim(),
      preferred_date: String(preferred_date).trim(),
      preferred_time: preferred_time ? String(preferred_time).trim() : 'Morning (7AM - 12PM)',
      notes: notes ? String(notes).trim() : null,
      status: 'pending' as const,
      created_at: new Date().toISOString(),
    };

    store.appointments.unshift(newAppointment);
    await saveStore(store);

    return NextResponse.json(
      {
        success: true,
        message:
          'Your appointment request has been submitted! Our Denpedent care team will call or WhatsApp you shortly to confirm.',
        appointment: newAppointment,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[POST /api/appointments] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal Server Error',
        message: 'Failed to record appointment. Please call or WhatsApp us on 0714 955654.',
      },
      { status: 500 }
    );
  }
}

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
    const status = req.nextUrl.searchParams.get('status');
    const search = req.nextUrl.searchParams.get('search')?.trim().toLowerCase();

    let results = [...store.appointments];

    if (status && status !== 'all') {
      results = results.filter((a) => a.status === status);
    }

    if (search) {
      results = results.filter(
        (a) =>
          a.patient_name.toLowerCase().includes(search) ||
          a.phone.toLowerCase().includes(search) ||
          a.service_requested.toLowerCase().includes(search) ||
          (a.email && a.email.toLowerCase().includes(search))
      );
    }

    results.sort((a, b) => b.id - a.id);

    return NextResponse.json({
      success: true,
      count: results.length,
      appointments: results,
    });
  } catch (error) {
    console.error('[GET /api/appointments] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve appointments' },
      { status: 500 }
    );
  }
}
