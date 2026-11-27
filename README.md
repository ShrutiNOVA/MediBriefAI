# MediBrief AI — Outpatient Pre-Intake Engine

> **Tagline:** Less paperwork. More patient care.

MediBrief AI transforms OPD waiting time into productive consultation preparation. Patients speak with a multilingual AI voice assistant in English, Hindi, Hinglish, or Kannada before entering the doctor's cabin. The assistant gathers structured medical histories, extracts laboratory report data via OCR, processes voice corrections, and delivers verified clinical briefs to doctor dashboards in real time.

---

## Key Features

1. **Voice-First Patient Intake**: Central animated microphone with Web Audio visualizer, Web Speech API integration, and audio echo loop protection.
2. **Multilingual Code-Switching**: Full support for English, Hindi, Hinglish, and Kannada conversations.
3. **Medical Document OCR**: Extracts lab values (FBS, HbA1c, CBC) and medication details from uploaded PDFs and images via Tesseract OCR.
4. **Voice Correction Engine**: Allows patients to speak corrections ("Teen nahi, paanch din se bukhar hai") and automatically updates structured fields.
5. **Doctor Workspace & Verification**: Real-time queue dashboard, symptom timelines, source badges (`Patient reported`, `Doc extracted`, `Verified`), collapsible original transcripts, and physician verification toggles.
6. **Clinical Safety Guardrails**: Non-diagnostic design, automatic emergency escalation alerts for severe symptoms, and physician verification disclaimers.
7. **Offline Standalone Demo Mode**: Fully functional demo simulator pre-seeded with patient **Ananya Rao (`MB-1042`)** working without external API credentials.

---

## Tech Stack

- **Framework**: Next.js 14 App Router, TypeScript
- **Styling**: Tailwind CSS, Lucide React icons
- **Database & Realtime**: Supabase PostgreSQL + Mock Store fallback
- **Speech Engine**: Web Speech API (STT) + Web Speech Synthesis (TTS)
- **AI Intelligence**: Gemini 1.5 Flash + Zod validation + Demo LLM fallback
- **Document OCR**: Tesseract.js + `pdf-parse`

---

## Quick Start & Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration (Optional)
Copy `.env.example` to `.env.local` if using live Supabase or Gemini API keys:
```bash
cp .env.example .env.local
```
*(Note: MediBrief AI operates out-of-the-box in Demo Mode without requiring any environment variables).*

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Application Routes

- `/` — Product Landing Page
- `/patient/check-in` — OPD Token Check-In & Language Selection
- `/patient/consent` — Privacy & Data Consent
- `/patient/intake/[sessionId]` — Voice-First Multilingual Assistant
- `/patient/documents/[sessionId]` — Prescription & Report OCR Upload
- `/patient/review/[sessionId]` — Summary Read-Back & Voice Correction
- `/patient/success/[sessionId]` — Submission Status Tracker
- `/doctor/login` — Physician Portal Login
- `/doctor/dashboard` — Live Patient Queue & Stats
- `/doctor/patients/[appointmentId]` — Structured Clinical Brief Workspace
- `/reception/login` — OPD Desk Login
- `/reception/dashboard` — Token Generation & Live Tracker
- `/demo` — Interactive Hackathon Simulator

---

## Hackathon Demo Walkthrough (Patient Ananya Rao)

1. Navigate to `/demo` or `/patient/check-in`.
2. Enter token `MB-1042` and select **Hinglish**.
3. Accept consent and start voice intake.
4. Speak or type: *"Mujhe teen din se bukhar hai aur weakness ho rahi hai."*
5. Answer follow-up questions regarding medications (*Paracetamol*) and existing conditions (*Diabetes*).
6. Upload synthetic lab report and observe OCR extraction of Fasting Blood Sugar and HbA1c values.
7. Perform voice correction on review screen (*"Teen nahi, paanch din se bukhar hai"*) and confirm.
8. Switch to Doctor Portal (`/doctor/dashboard`) to view `MB-1042` ready for review.
9. Open clinical brief, inspect symptom timeline, verify fields, and complete consultation.

---

## Clinical Safety & Limitations

- **Prototype Disclaimer**: MediBrief AI is a hackathon prototype designed for intake assistance. It does not provide medical diagnoses or prescriptions.
- **Speech API**: Web Speech API requires browser microphone permissions (best experienced on Chrome / Safari).
