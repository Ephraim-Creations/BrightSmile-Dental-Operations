import { NextResponse } from 'next/server';
import { getStorageMode } from '@/lib/store';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'Denpedent Dental Care API',
    location: 'Makongeni, Thika, Kenya',
    storage: getStorageMode(),
    timestamp: new Date().toISOString(),
  });
}
