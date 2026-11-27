'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { ShieldCheck, Mic, FileText, UserCheck, Lock, ArrowRight, HelpCircle } from 'lucide-react';
import { Language } from '@/types';

function ConsentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || 'MB-1042';
  const lang = (searchParams.get('lang') as Language) || 'hinglish';

  const [voiceConsent, setVoiceConsent] = useState<boolean>(true);
  const [documentConsent, setDocumentConsent] = useState<boolean>(true);
  const [doctorSharingConsent, setDoctorSharingConsent] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleStartIntake = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/intake/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentToken: token,
          language: lang,
          consentGiven: voiceConsent && doctorSharingConsent,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to start intake session');

      router.push(`/patient/intake/${data.sessionId}?token=${token}&lang=${lang}`);
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  };

  return (
    <main className="max-w-xl mx-auto px-4 py-8 w-full flex-1">
      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-3">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Privacy & Consent</h1>
        <p className="text-xs text-slate-600 mt-1">
          Your privacy and clinical safety are our top priorities.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 space-y-2">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Lock className="w-4 h-4 text-teal-600" />
            <span>How your data is protected</span>
          </div>
          <p className="leading-relaxed">
            MediBrief AI collects your reported symptoms and medical documents strictly for your assigned doctor's consultation. Raw voice audio is processed in real time and is not permanently stored.
          </p>
        </div>

        {/* Consent Switches */}
        <div className="space-y-4">
          <label className="flex items-start gap-3 p-3.5 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition">
            <input
              type="checkbox"
              checked={voiceConsent}
              onChange={(e) => setVoiceConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
            />
            <div className="text-xs">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5 text-teal-600" />
                Voice Assistant Processing
              </span>
              <p className="text-slate-500 mt-0.5">
                Allow MediBrief assistant to process spoken answers to gather your medical history.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition">
            <input
              type="checkbox"
              checked={documentConsent}
              onChange={(e) => setDocumentConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
            />
            <div className="text-xs">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-teal-600" />
                Medical Document OCR
              </span>
              <p className="text-slate-500 mt-0.5">
                Allow text extraction from uploaded prescriptions and laboratory reports.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition">
            <input
              type="checkbox"
              checked={doctorSharingConsent}
              onChange={(e) => setDoctorSharingConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
            />
            <div className="text-xs">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-teal-600" />
                Clinical Brief Sharing
              </span>
              <p className="text-slate-500 mt-0.5">
                Share the generated medical brief exclusively with your assigned physician.
              </p>
            </div>
          </label>
        </div>

        {/* Action Controls */}
        <div className="space-y-3 pt-2">
          <button
            onClick={handleStartIntake}
            disabled={!voiceConsent || !doctorSharingConsent || isSubmitting}
            className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm shadow-sm transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Starting Assistant...' : 'I Consent — Start Voice Intake'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => router.push(`/patient/documents/session-1042?token=${token}`)}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs transition flex items-center justify-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
            <span>Uncomfortable speaking in public? Skip to document upload</span>
          </button>
        </div>
      </div>
    </main>
  );
}

export default function ConsentPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs">Loading consent screen...</div>}>
        <ConsentContent />
      </Suspense>
    </div>
  );
}
