import { Appointment, ClinicalBrief, ConversationMessage, MedicalDocument, Patient } from '@/types';
import { FEATURED_PATIENT, INITIAL_CLINICAL_BRIEF, INITIAL_DEMO_APPOINTMENTS } from '../demo-data';

class MockDataStore {
  private appointments: Map<string, Appointment> = new Map();
  private patients: Map<string, Patient> = new Map();
  private briefs: Map<string, ClinicalBrief> = new Map();
  private messages: Map<string, ConversationMessage[]> = new Map();
  private documents: Map<string, MedicalDocument[]> = new Map();

  constructor() {
    this.patients.set(FEATURED_PATIENT.id, FEATURED_PATIENT);
    
    INITIAL_DEMO_APPOINTMENTS.forEach((apt) => {
      this.appointments.set(apt.appointmentToken, apt);
      this.appointments.set(apt.id, apt);
    });

    this.briefs.set(INITIAL_CLINICAL_BRIEF.appointmentId, INITIAL_CLINICAL_BRIEF);
    this.briefs.set(INITIAL_CLINICAL_BRIEF.id, INITIAL_CLINICAL_BRIEF);

    // Initial conversation transcript for Ananya Rao demo
    this.messages.set('session-1042', [
      {
        id: 'msg-1',
        sessionId: 'session-1042',
        sender: 'ai',
        text: 'Namaste! Main MediBrief hoon. Doctor se milne se pehle, aap mujhe bata sakte hain ki aapko kya takleef ho rahi hai?',
        detectedLanguage: 'hinglish',
        timestamp: new Date(Date.now() - 300000).toISOString(),
      },
      {
        id: 'msg-2',
        sessionId: 'session-1042',
        sender: 'patient',
        text: 'Mujhe teen din se bukhar hai aur weakness bhi ho rahi hai.',
        detectedLanguage: 'hinglish',
        timestamp: new Date(Date.now() - 240000).toISOString(),
      },
      {
        id: 'msg-3',
        sessionId: 'session-1042',
        sender: 'ai',
        text: 'Samajh gaya. Kya aapne bukhar ke liye koi dawa li hai?',
        detectedLanguage: 'hinglish',
        timestamp: new Date(Date.now() - 180000).toISOString(),
      },
      {
        id: 'msg-4',
        sessionId: 'session-1042',
        sender: 'patient',
        text: 'Haan, kal paracetamol li thi.',
        detectedLanguage: 'hinglish',
        timestamp: new Date(Date.now() - 120000).toISOString(),
      },
      {
        id: 'msg-5',
        sessionId: 'session-1042',
        sender: 'ai',
        text: 'Kya aapko pehle se diabetes, blood pressure ya koi aur medical condition hai?',
        detectedLanguage: 'hinglish',
        timestamp: new Date(Date.now() - 60000).toISOString(),
      },
      {
        id: 'msg-6',
        sessionId: 'session-1042',
        sender: 'patient',
        text: 'Haan, mujhe diabetes hai.',
        detectedLanguage: 'hinglish',
        timestamp: new Date().toISOString(),
      },
    ]);
  }

  public getAppointmentByToken(token: string): Appointment | null {
    const cleanToken = token.trim().toUpperCase();
    return this.appointments.get(cleanToken) || null;
  }

  public getAllAppointments(): Appointment[] {
    const unique = new Map<string, Appointment>();
    this.appointments.forEach((apt) => unique.set(apt.id, apt));
    return Array.from(unique.values());
  }

  public updateAppointmentStatus(appointmentIdOrToken: string, status: Appointment['status']) {
    const apt = this.appointments.get(appointmentIdOrToken);
    if (apt) {
      apt.status = status;
      this.appointments.set(apt.id, apt);
      this.appointments.set(apt.appointmentToken, apt);
    }
  }

  public getClinicalBriefByAppointmentId(appointmentId: string): ClinicalBrief | null {
    return this.briefs.get(appointmentId) || null;
  }

  public saveClinicalBrief(brief: ClinicalBrief) {
    this.briefs.set(brief.id, brief);
    this.briefs.set(brief.appointmentId, brief);
  }

  public getMessages(sessionId: string): ConversationMessage[] {
    return this.messages.get(sessionId) || [];
  }

  public addMessage(sessionId: string, msg: ConversationMessage) {
    const list = this.messages.get(sessionId) || [];
    list.push(msg);
    this.messages.set(sessionId, list);
  }

  public getDocuments(sessionId: string): MedicalDocument[] {
    return this.documents.get(sessionId) || [];
  }

  public addDocument(sessionId: string, doc: MedicalDocument) {
    const list = this.documents.get(sessionId) || [];
    list.push(doc);
    this.documents.set(sessionId, list);
  }

  public resetDemoData() {
    this.appointments.clear();
    this.briefs.clear();
    this.messages.clear();
    this.documents.clear();
    
    INITIAL_DEMO_APPOINTMENTS.forEach((apt) => {
      this.appointments.set(apt.appointmentToken, apt);
      this.appointments.set(apt.id, apt);
    });

    this.briefs.set(INITIAL_CLINICAL_BRIEF.appointmentId, INITIAL_CLINICAL_BRIEF);
    this.briefs.set(INITIAL_CLINICAL_BRIEF.id, INITIAL_CLINICAL_BRIEF);
  }
}

export const mockStore = new MockDataStore();
