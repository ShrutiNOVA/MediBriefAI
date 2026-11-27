'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  Mic,
  FileText,
  User,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Stethoscope,
  ChevronRight,
} from 'lucide-react';
import { mockStore } from '@/lib/supabase/mock-store';

export default function DemoPage() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const steps = [
    {
      id: 1,
      title: '1. Patient Check-In',
      desc: 'Enter token MB-1042 & select Hinglish language',
      actionUrl: '/patient/check-in',
      badge: 'Patient Role',
    },
    {
      id: 2,
      title: '2. Multilingual Voice Intake',
      desc: 'Talk with AI assistant regarding fever & weakness',
      actionUrl: '/patient/intake/session-1042?token=MB-1042&lang=hinglish',
      badge: 'Patient Role',
    },
    {
      id: 3,
      title: '3. Medical Document Upload',
      desc: 'Upload lab report & run Tesseract OCR',
      actionUrl: '/patient/documents/session-1042?token=MB-1042',
      badge: 'Patient Role',
    },
    {
      id: 4,
      title: '4. Voice Correction & Submit',
      desc: 'Correct duration from 3 days to 5 days & share with doctor',
      actionUrl: '/patient/review/session-1042?token=MB-1042',
      badge: 'Patient Role',
    },
    {
      id: 5,
      title: '5. Doctor Dashboard & Queue',
      desc: 'Observe MB-1042 status update in real-time queue',
      actionUrl: '/doctor/dashboard',
      badge: 'Doctor Role',
    },
    {
      id: 6,
      title: '6. Physician Verification Workspace',
      desc: 'Review clinical brief, timeline, lab values & complete consultation',
      actionUrl: '/doctor/patients/apt-1042',
      badge: 'Doctor Role',
    },
  ];

  const handleResetDemo = () => {
    mockStore.resetDemoData();
    setResetMessage('Demo records restored to default synthetic state.');
    setTimeout(() => setResetMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8 w-full flex-1 space-y-8">
        <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-teal-500/20 text-teal-300 text-xs font-bold px-2.5 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Hackathon Simulator</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">MediBrief AI — Live Demo Mode</h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
              Step through the full patient-to-doctor consultation preparation journey with pre-seeded patient Ananya Rao (MB-1042).
            </p>
          </div>

          <button
            onClick={handleResetDemo}
            className="self-start sm:self-auto px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-teal-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo State</span>
          </button>
        </div>

        {resetMessage && (
          <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-800 font-bold text-center">
            {resetMessage}
          </div>
        )}

        {/* Demo Patient Summary Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <h2 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Featured Demo Patient Profile</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
            <div>
              <span className="text-slate-500 font-semibold block">Patient Name</span>
              <strong className="text-slate-900 text-sm">Ananya Rao</strong>
            </div>
            <div>
              <span className="text-slate-500 font-semibold block">Age & Gender</span>
              <strong className="text-slate-900 text-sm">42 yrs • Female</strong>
            </div>
            <div>
              <span className="text-slate-500 font-semibold block">Appointment Token</span>
              <strong className="text-teal-700 font-mono text-sm">MB-1042</strong>
            </div>
            <div>
              <span className="text-slate-500 font-semibold block">Assigned Doctor</span>
              <strong className="text-slate-900 text-sm">Dr. Sharma</strong>
            </div>
          </div>
        </div>

        {/* Step-by-Step Guided Journey Cards */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900">Guided Demo Steps</h2>

          <div className="grid grid-cols-1 gap-3">
            {steps.map((s) => (
              <div
                key={s.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs hover:border-teal-300 transition flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-extrabold text-xs">
                    0{s.id}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                      <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded">
                        {s.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{s.desc}</p>
                  </div>
                </div>

                <Link
                  href={s.actionUrl}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition shadow-2xs flex-shrink-0"
                >
                  <span>Launch Step</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
