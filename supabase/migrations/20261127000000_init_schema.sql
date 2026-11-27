-- MediBrief AI Master PostgreSQL Schema
-- Migration: 20261127000000_init_schema.sql

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable Row Level Security
ALTER DEFAULT PRIVILEGES REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('patient', 'doctor', 'receptionist', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Patients Table
CREATE TABLE IF NOT EXISTS public.patients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  age INTEGER NOT NULL,
  gender TEXT,
  preferred_language TEXT NOT NULL DEFAULT 'en',
  phone_number TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Appointments Table
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  appointment_token TEXT UNIQUE NOT NULL,
  appointment_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  department TEXT NOT NULL DEFAULT 'General Medicine',
  status TEXT NOT NULL CHECK (status IN ('waiting', 'intake_in_progress', 'ready_for_review', 'staff_help_requested', 'under_consultation', 'completed')) DEFAULT 'waiting',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Intake Sessions Table
CREATE TABLE IF NOT EXISTS public.intake_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE CASCADE,
  language TEXT NOT NULL DEFAULT 'en',
  status TEXT NOT NULL CHECK (status IN ('initiated', 'in_progress', 'reviewing', 'confirmed', 'cancelled')) DEFAULT 'initiated',
  consent_given BOOLEAN NOT NULL DEFAULT FALSE,
  consent_timestamp TIMESTAMPTZ,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Conversation Messages Table
CREATE TABLE IF NOT EXISTS public.conversation_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES public.intake_sessions(id) ON DELETE CASCADE,
  sender TEXT NOT NULL CHECK (sender IN ('ai', 'patient', 'system')),
  original_text TEXT NOT NULL,
  detected_language TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Medical Documents Table
CREATE TABLE IF NOT EXISTS public.medical_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES public.intake_sessions(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  file_type TEXT NOT NULL,
  extraction_status TEXT CHECK (extraction_status IN ('pending', 'processing', 'completed', 'failed', 'unreadable')) DEFAULT 'pending',
  extracted_text TEXT,
  extracted_fields JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Clinical Briefs Table
CREATE TABLE IF NOT EXISTS public.clinical_briefs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES public.intake_sessions(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE CASCADE,
  structured_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  summary TEXT NOT NULL,
  patient_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  doctor_verified BOOLEAN NOT NULL DEFAULT FALSE,
  verified_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Staff Review Requests Table
CREATE TABLE IF NOT EXISTS public.staff_review_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE CASCADE,
  reason TEXT NOT NULL,
  status TEXT CHECK (status IN ('pending', 'in_progress', 'resolved')) DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Audit Logs Table
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create Indexes
CREATE INDEX IF NOT EXISTS idx_appointments_token ON public.appointments(appointment_token);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor ON public.appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON public.appointments(status);
CREATE INDEX IF NOT EXISTS idx_intake_sessions_appointment ON public.intake_sessions(appointment_id);
CREATE INDEX IF NOT EXISTS idx_conversation_messages_session ON public.conversation_messages(session_id);
CREATE INDEX IF NOT EXISTS idx_medical_docs_session ON public.medical_documents(session_id);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.intake_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medical_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinical_briefs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_review_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Basic Permissive RLS Policies for Anon & Service Roles during intake/demo
CREATE POLICY "Public intake check-in select" ON public.appointments FOR SELECT USING (true);
CREATE POLICY "Public intake update appointment status" ON public.appointments FOR ALL USING (true);
CREATE POLICY "Public intake session access" ON public.intake_sessions FOR ALL USING (true);
CREATE POLICY "Public conversation message access" ON public.conversation_messages FOR ALL USING (true);
CREATE POLICY "Public medical documents access" ON public.medical_documents FOR ALL USING (true);
CREATE POLICY "Public clinical brief access" ON public.clinical_briefs FOR ALL USING (true);
CREATE POLICY "Public staff review requests" ON public.staff_review_requests FOR ALL USING (true);
