import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/supabase/mock-store';
import { z } from 'zod';

const RequestSchema = z.object({
  appointmentId: z.string(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { appointmentId } = RequestSchema.parse(body);

    mockStore.updateAppointmentStatus(appointmentId, 'completed');

    return NextResponse.json({
      success: true,
      appointmentId,
      status: 'completed',
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 400 });
  }
}
