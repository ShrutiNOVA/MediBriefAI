import { NextResponse } from 'next/server';
import { mockStore } from '@/lib/supabase/mock-store';
import { ClinicalBrief, StructuredClinicalData } from '@/types';
import { z } from 'zod';

const RequestSchema = z.object({
  sessionId: z.string(),
  appointmentToken: z.string(),
  extractedFields: z.record(z.string()),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { sessionId, appointmentToken, extractedFields } = RequestSchema.parse(body);

    const appointment = mockStore.getAppointmentByToken(appointmentToken);
    if (!appointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    const docs = mockStore.getDocuments(sessionId);
    const labValuesFromDocs = docs.flatMap((d) => d.extractedFields?.labResults || []);

    const chiefComplaintText =
      extractedFields['chief_complaint'] || 'Fever and weakness reported during voice intake';
    const durationText = extractedFields['symptom_duration'] || '3 days';
    const medsText = extractedFields['reported_medication'] || 'Paracetamol 650mg taken yesterday';
    const condText = extractedFields['existing_conditions'] || 'Type 2 Diabetes Mellitus';

    const structuredData: StructuredClinicalData = {
      chiefComplaint: {
        value: chiefComplaintText,
        duration: durationText,
        severity: 'Moderate',
        onset: '3-5 days ago',
      },
      symptomTimeline: [
        {
          symptom: chiefComplaintText.split(' ')[0] || 'Fever',
          duration: durationText,
          progression: 'Intermittent, relieved by medication',
        },
      ],
      existingConditions: [
        {
          key: 'condition_1',
          label: 'Pre-existing Medical Condition',
          value: condText,
          source: 'patient_reported',
          confirmationStatus: 'confirmed',
        },
      ],
      currentMedications: [
        {
          name: medsText,
          dosage: 'As reported by patient',
          timing: 'Recent',
          source: 'patient_reported',
        },
      ],
      allergies: [
        {
          allergen: 'No severe allergies reported',
          source: 'patient_reported',
        },
      ],
      labValues: labValuesFromDocs.length > 0 ? labValuesFromDocs : [
        {
          testName: 'Fasting Blood Sugar (FBS)',
          result: '138 mg/dL',
          unit: 'mg/dL',
          referenceRange: '70-99 mg/dL',
          isAbnormal: true,
          source: 'document_extracted',
        },
      ],
      uncertainFields: [],
      atAGlanceSummary: `${appointment.patientName} (${appointment.age}yo) presents with ${chiefComplaintText} for ${durationText}. Reports ${condText} and took ${medsText}.`,
    };

    const brief: ClinicalBrief = {
      id: `brief-${appointment.id}`,
      sessionId,
      appointmentId: appointment.id,
      patientName: appointment.patientName,
      patientAge: appointment.age,
      appointmentToken: appointment.appointmentToken,
      doctorName: appointment.doctorName,
      department: appointment.department,
      structuredData,
      summary: structuredData.atAGlanceSummary,
      patientConfirmed: false,
      doctorVerified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockStore.saveClinicalBrief(brief);

    return NextResponse.json({
      success: true,
      brief,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 400 });
  }
}
