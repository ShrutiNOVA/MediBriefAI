import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/supabase/mock-store';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const statusFilter = searchParams.get('status');
    const searchQuery = searchParams.get('search');

    let appointments = mockStore.getAllAppointments();

    if (statusFilter && statusFilter !== 'all') {
      appointments = appointments.filter((apt) => apt.status === statusFilter);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      appointments = appointments.filter(
        (apt) =>
          apt.patientName.toLowerCase().includes(q) ||
          apt.appointmentToken.toLowerCase().includes(q) ||
          apt.department.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({
      success: true,
      appointments,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
