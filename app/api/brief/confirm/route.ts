import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/supabase/mock-store';
import { z } from 'zod';

const RequestSchema = z.object({
  briefId: z.string(),
  appointmentToken: z.string(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { briefId, appointmentToken } = RequestSchema.parse(body);

    const appointment = mockStore.getAppointmentByToken(appointmentToken);
    if (appointment) {
      // Mark status as ready_for_review for Doctor Dashboard
      mockStore.updateAppointmentStatus(appointment.id, 'ready_for_review');
    }

    const brief = mockStore.getClinicalBriefByAppointmentId(appointment?.id || briefId);
    if (brief) {
      brief.patientConfirmed = true;
      brief.updatedAt = new Date().toISOString();
      mockStore.saveClinicalBrief(brief);
    }

    return NextResponse.json({
      success: true,
      status: 'ready_for_review',
      message: 'Your medical brief has been shared with your doctor. Please wait for your appointment call.',
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 400 });
  }
}
