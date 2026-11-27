import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/supabase/mock-store';
import { z } from 'zod';

const RequestSchema = z.object({
  token: z.string().min(1, 'Token is required'),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { token } = RequestSchema.parse(body);

    const appointment = mockStore.getAppointmentByToken(token);

    if (!appointment) {
      return NextResponse.json(
        { error: 'Appointment token not found. Please check token or scan again.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      appointment,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Invalid request body' },
      { status: 400 }
    );
  }
}
