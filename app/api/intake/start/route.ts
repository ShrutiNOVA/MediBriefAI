import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/supabase/mock-store';
import { z } from 'zod';

const RequestSchema = z.object({
  appointmentToken: z.string(),
  language: z.enum(['en', 'hi', 'hinglish', 'kn']),
  consentGiven: z.boolean(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { appointmentToken, language, consentGiven } = RequestSchema.parse(body);

    const appointment = mockStore.getAppointmentByToken(appointmentToken);
    if (!appointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    // Update appointment status to intake_in_progress
    mockStore.updateAppointmentStatus(appointment.id, 'intake_in_progress');

    const sessionId = `session-${appointment.id}`;

    return NextResponse.json({
      success: true,
      sessionId,
      appointment,
      language,
      initialGreeting:
        language === 'hi' || language === 'hinglish'
          ? 'Namaste! Main MediBrief hoon. Doctor se milne se pehle, aap mujhe bata sakte hain ki aapko kya takleef ho rahi hai?'
          : 'Hello! I am MediBrief. Before you see the doctor, could you please share what health concern brings you in today?',
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 400 });
  }
}
