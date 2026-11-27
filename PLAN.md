# MediBrief AI — Product & Technical Master Plan

Tagline: **Less paperwork. More patient care.**

## 1. Product Scope
MediBrief AI is a production-ready, multilingual AI voice assistant and clinical intake platform for Indian outpatient departments and hospitals. It turns patient waiting time into consultation preparation by:
- Engaging patients in multilingual voice conversations (English, Hindi, Hinglish, Kannada).
- Extracting structured medical information (chief complaint, duration, symptoms, medications, history, allergies).
- Extracting clinical details from uploaded medical documents (scans, PDFs, prescriptions, lab reports).
- Enabling patient voice review and correction before submission.
- Delivering structured, verified clinical briefs to doctor dashboards in real time.
- Providing receptionist management for tokens, QR codes, and staff assistance alerts.

---

## 2. Architecture
```
+-----------------------------------------------------------------------------------------+
|                                    PATIENT WORKFLOW                                     |
|  Check-In -> Consent -> Multilingual Voice Intake -> Document Upload -> Review & Confirm|
+-----------------------------------------------------------------------------------------+
                                             |
                  Speech Provider Adapter (Web Speech API / Speech Synthesis)
                                             |
+-----------------------------------------------------------------------------------------+
|                                  NEXT.JS API ROUTER                                     |
|  - API Route Handlers (/api/intake/*, /api/documents/*, /api/brief/*, /api/doctor/*)   |
|  - AI Provider Adapter (Gemini API / Zod Structured Output / Standalone Demo Engine)    |
|  - Document Processing Adapter (PDF text extractor + Tesseract OCR Engine)              |
+-----------------------------------------------------------------------------------------+
                                             |
+-----------------------------------------------------------------------------------------+
|                                 SUPABASE DATA & STORAGE                                 |
|  - PostgreSQL Database (RLS Policies, Triggers, Indexes)                                |
|  - Storage Buckets (Private medical documents)                                          |
|  - Realtime Engine (Queue updates for Doctor & Receptionist dashboards)                 |
+-----------------------------------------------------------------------------------------+
                                             |
+-----------------------------------------------------------------------------------------+
|                                    DOCTOR WORKFLOW                                      |
|  Dashboard -> Live Patient Queue -> Structured Clinical Brief -> Verification -> Complete|
+-----------------------------------------------------------------------------------------+
```

---

## 3. Database Design
- **profiles**: `id, full_name, role (patient/doctor/receptionist), created_at`
- **patients**: `id, full_name, age, preferred_language, created_at`
- **appointments**: `id, patient_id, doctor_id, appointment_token, appointment_time, department, status, created_at`
- **intake_sessions**: `id, appointment_id, language, status, consent_given, consent_timestamp, started_at, completed_at, updated_at`
- **conversation_messages**: `id, session_id, sender, original_text, detected_language, created_at`
- **medical_documents**: `id, session_id, file_name, storage_path, file_type, extraction_status, extracted_text, created_at`
- **clinical_briefs**: `id, session_id, appointment_id, structured_data, summary, patient_confirmed, doctor_verified, created_at, updated_at`
- **staff_review_requests**: `id, appointment_id, reason, status, created_at`
- **audit_logs**: `id, actor_id, action, resource_type, resource_id, created_at`

---

## 4. Implementation Milestones
- **Milestone 1**: Framework Setup, Design System, Tailwind Theme, Landing Page.
- **Milestone 2**: Speech Engine (Browser STT/TTS adapters), Audio Waveform, Voice Assistant UI.
- **Milestone 3**: AI Adapter, Gemini API integration, Structured JSON extraction, Demo Fallback LLM.
- **Milestone 4**: Supabase Database Migrations, RLS Policies, Mock Data Store for standalone demo.
- **Milestone 5**: Clinical Brief Generation, Patient Voice Review & Correction, Confirmation Workflow.
- **Milestone 6**: Document Upload, PDF Parsing, Image OCR (Tesseract.js), Data Structuring.
- **Milestone 7**: Doctor Workspace Dashboard, Real-time Queue, Clinical Brief Verification view.
- **Milestone 8**: Receptionist Dashboard, Token/QR Code generation, Emergency Escalation system.
- **Milestone 9**: End-to-End Demo Mode (`/demo`), Production Build, Comprehensive Manual & Auto Testing.

---

## 5. Credentials & Environment Setup
- `NEXT_PUBLIC_SUPABASE_URL` (Optional for live DB; mock fallback enabled for demo mode)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GEMINI_API_KEY` (Optional for live Gemini 2.5/1.5 Flash; synthetic demo engine enabled if absent)

---

## 6. Technical Risks & Mitigations
- **Speech API Compatibility**: Handled via browser feature detection + instant keyboard fallback UI.
- **Microphone Echo & Feedback Loop**: Audio recognition is programmatically muted while TTS audio is playing.
- **Hinglish & Regional Accents**: AI adapter handles multi-dialect input and validates uncertain fields directly with the patient.
- **Medical Safety**: Non-diagnostic design banner, clinician verification checks, immediate staff escalation for urgent symptoms.

---

## 7. Acceptance Criteria
- Full patient intake flow via voice and keyboard.
- Live structured extraction into Chief Complaint, Timeline, History, Meds, Allergies.
- Working voice correction capability ("Teen nahi, paanch din se bukhar hai").
- Document OCR and data structuring.
- Real-time Doctor dashboard queue and clinical brief verification workspace.
- Standalone Demo Mode running flawlessly without required external credentials.
