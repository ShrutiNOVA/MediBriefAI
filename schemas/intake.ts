import { z } from 'zod';

export const AIResponseSchema = z.object({
  replyText: z.string(),
  detectedLanguage: z.enum(['en', 'hi', 'hinglish', 'kn']),
  extractedFields: z.record(z.string()),
  missingFields: z.array(z.string()),
  uncertainFields: z.array(z.string()),
  needsConfirmation: z.boolean(),
  nextQuestion: z.string(),
  intakeComplete: z.boolean(),
  staffReviewRequired: z.boolean(),
  escalationReason: z.string().optional(),
});

export const ClinicalBriefDataSchema = z.object({
  chiefComplaint: z.object({
    value: z.string(),
    duration: z.string(),
    severity: z.string(),
    onset: z.string(),
  }),
  symptomTimeline: z.array(
    z.object({
      symptom: z.string(),
      duration: z.string(),
      progression: z.string(),
    })
  ),
  existingConditions: z.array(
    z.object({
      key: z.string(),
      label: z.string(),
      value: z.string(),
      source: z.enum(['patient_reported', 'document_extracted', 'patient_confirmed', 'doctor_verified']),
      confirmationStatus: z.enum(['unconfirmed', 'confirmed', 'corrected']),
    })
  ),
  currentMedications: z.array(
    z.object({
      name: z.string(),
      dosage: z.string().optional(),
      timing: z.string().optional(),
      source: z.enum(['patient_reported', 'document_extracted', 'patient_confirmed', 'doctor_verified']),
    })
  ),
  allergies: z.array(
    z.object({
      allergen: z.string(),
      reaction: z.string().optional(),
      source: z.enum(['patient_reported', 'document_extracted', 'patient_confirmed', 'doctor_verified']),
    })
  ),
  labValues: z.array(
    z.object({
      testName: z.string(),
      result: z.string(),
      unit: z.string().optional(),
      referenceRange: z.string().optional(),
      isAbnormal: z.boolean().optional(),
      source: z.enum(['patient_reported', 'document_extracted', 'patient_confirmed', 'doctor_verified']),
    })
  ),
  uncertainFields: z.array(
    z.object({
      key: z.string(),
      label: z.string(),
      value: z.string(),
      source: z.enum(['patient_reported', 'document_extracted', 'patient_confirmed', 'doctor_verified']),
      confirmationStatus: z.enum(['unconfirmed', 'confirmed', 'corrected']),
      isUncertain: z.boolean().optional(),
      uncertaintyReason: z.string().optional(),
    })
  ),
  atAGlanceSummary: z.string(),
});
