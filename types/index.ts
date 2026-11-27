export type Language = 'en' | 'hi' | 'hinglish' | 'kn';

export type AppointmentStatus = 
  | 'waiting' 
  | 'intake_in_progress' 
  | 'ready_for_review' 
  | 'staff_help_requested' 
  | 'under_consultation' 
  | 'completed';

export type FieldSource = 
  | 'patient_reported' 
  | 'document_extracted' 
  | 'patient_confirmed' 
  | 'doctor_verified';

export type ConfirmationStatus = 'unconfirmed' | 'confirmed' | 'corrected';

export interface ExtractedField {
  key: string;
  label: string;
  value: string;
  source: FieldSource;
  sourceReference?: string;
  confirmationStatus: ConfirmationStatus;
  isUncertain?: boolean;
  uncertaintyReason?: string;
}

export interface ChiefComplaintData {
  value: string;
  duration: string;
  severity: string;
  onset: string;
}

export interface MedicationItem {
  id?: string;
  name: string;
  dosage?: string;
  timing?: string;
  source: FieldSource;
  isUncertain?: boolean;
}

export interface AllergyItem {
  id?: string;
  allergen: string;
  reaction?: string;
  source: FieldSource;
}

export interface LabValueItem {
  id?: string;
  testName: string;
  result: string;
  unit?: string;
  referenceRange?: string;
  isAbnormal?: boolean;
  source: FieldSource;
}

export interface StructuredClinicalData {
  chiefComplaint: ChiefComplaintData;
  symptomTimeline: Array<{
    symptom: string;
    duration: string;
    progression: string;
  }>;
  existingConditions: ExtractedField[];
  currentMedications: MedicationItem[];
  allergies: AllergyItem[];
  labValues: LabValueItem[];
  uncertainFields: ExtractedField[];
  atAGlanceSummary: string;
}

export interface ConversationMessage {
  id: string;
  sessionId: string;
  sender: 'ai' | 'patient' | 'system';
  text: string;
  detectedLanguage?: Language;
  timestamp: string;
}

export interface MedicalDocument {
  id: string;
  sessionId: string;
  fileName: string;
  fileType: string;
  storagePath: string;
  extractionStatus: 'pending' | 'processing' | 'completed' | 'failed' | 'unreadable';
  extractedText?: string;
  extractedFields?: Record<string, any>;
  createdAt: string;
}

export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender?: string;
  preferredLanguage: Language;
  phoneNumber?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  patientName: string;
  doctorName: string;
  age: number;
  department: string;
  appointmentToken: string;
  appointmentTime: string;
  status: AppointmentStatus;
  chiefComplaint?: string;
  createdAt: string;
}

export interface ClinicalBrief {
  id: string;
  sessionId: string;
  appointmentId: string;
  patientName: string;
  patientAge: number;
  appointmentToken: string;
  doctorName: string;
  department: string;
  structuredData: StructuredClinicalData;
  summary: string;
  patientConfirmed: boolean;
  doctorVerified: boolean;
  verifiedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AIResponsePayload {
  replyText: string;
  detectedLanguage: Language;
  extractedFields: Record<string, string>;
  missingFields: string[];
  uncertainFields: string[];
  needsConfirmation: boolean;
  nextQuestion: string;
  intakeComplete: boolean;
  staffReviewRequired: boolean;
  escalationReason?: string;
}
