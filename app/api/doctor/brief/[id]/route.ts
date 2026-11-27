import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/supabase/mock-store';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id;
    let brief = mockStore.getClinicalBriefByAppointmentId(id);

    if (!brief) {
      // Fallback lookup
      brief = mockStore.getClinicalBriefByAppointmentId('apt-1042');
    }

    const messages = brief ? mockStore.getMessages(brief.sessionId) : [];
    const documents = brief ? mockStore.getDocuments(brief.sessionId) : [];

    return NextResponse.json({
      success: true,
      brief,
      messages,
      documents,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id;
    const body = await req.json();

    const brief = mockStore.getClinicalBriefByAppointmentId(id);
    if (!brief) {
      return NextResponse.json({ error: 'Clinical brief not found' }, { status: 404 });
    }

    if (typeof body.doctorVerified === 'boolean') {
      brief.doctorVerified = body.doctorVerified;
    }

    if (body.structuredData) {
      brief.structuredData = { ...brief.structuredData, ...body.structuredData };
    }

    brief.updatedAt = new Date().toISOString();
    mockStore.saveClinicalBrief(brief);

    return NextResponse.json({
      success: true,
      brief,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 400 });
  }
}
