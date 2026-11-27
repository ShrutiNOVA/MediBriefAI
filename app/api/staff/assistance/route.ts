import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/supabase/mock-store';
import { z } from 'zod';

const RequestSchema = z.object({
  appointmentToken: z.string(),
  reason: z.string(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { appointmentToken, reason } = RequestSchema.parse(body);

    const appointment = mockStore.getAppointmentByToken(appointmentToken);
    if (appointment) {
      mockStore.updateAppointmentStatus(appointment.id, 'staff_help_requested');
    }

    return NextResponse.json({
      success: true,
      message: 'Staff assistance requested. Hospital desk alerted.',
      appointmentToken,
      reason,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 400 });
  }
}
