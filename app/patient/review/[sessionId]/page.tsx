'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import {
  Volume2,
  Mic,
  CheckCircle2,
  Edit3,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  FileText,
  User,
  Activity,
  Pill,
} from 'lucide-react';
import { ttsAdapter } from '@/lib/speech/speech-synthesis';
import { speechRecognitionAdapter } from '@/lib/speech/speech-recognition';

function PatientReviewContent() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const sessionId = (params?.sessionId as string) || 'session-1042';
  const token = searchParams.get('token') || 'MB-1042';

  const [extractedFields, setExtractedFields] = useState<Record<string, string>>({
    chief_complaint: 'Fever and general body weakness',
    symptom_duration: '3 days',
    reported_medication: 'Paracetamol 650mg taken yesterday',
    existing_conditions: 'Type 2 Diabetes Mellitus',
  });

  const [isReadingSummary, setIsReadingSummary] = useState<boolean>(false);
  const [isListeningCorrection, setIsListeningCorrection] = useState<boolean>(false);
  const [correctionInput, setCorrectionInput] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [briefId, setBriefId] = useState<string>('');

  useEffect(() => {
    // Generate brief
    generateBrief();
  }, []);

  const generateBrief = async () => {
    try {
      const res = await fetch('/api/brief/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          appointmentToken: token,
          extractedFields,
        }),
      });

      const data = await res.json();
      if (data.brief) {
        setBriefId(data.brief.id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const getSummaryText = () => {
    return `Aapko ${extractedFields.symptom_duration || '3 din'} se bukhar aur kamzori hai. Aapne ${extractedFields.reported_medication || 'paracetamol'} li hai, aur aapko ${extractedFields.existing_conditions || 'diabetes'} hai. Kya yeh jaankari sahi hai?`;
  };

  const readSummaryAloud = () => {
    setIsReadingSummary(true);
    ttsAdapter.speak(getSummaryText(), {
      language: 'hi-IN',
      onEnd: () => setIsReadingSummary(false),
    });
  };

  const handleApplyCorrection = async (text: string) => {
    if (!text.trim()) return;

    try {
      const res = await fetch('/api/intake/correct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          correctionText: text,
          language: 'hinglish',
          extractedFields,
        }),
      });

      const data = await res.json();
      if (data.updatedFields) {
        setExtractedFields(data.updatedFields);
        // Read back updated response
        if (data.replyText) {
          ttsAdapter.speak(data.replyText, { language: 'hi-IN' });
        }
      }
      setCorrectionInput('');
      setIsListeningCorrection(false);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleCorrectionMic = () => {
    if (isListeningCorrection) {
      speechRecognitionAdapter.stop();
      setIsListeningCorrection(false);
    } else {
      setIsListeningCorrection(true);
      speechRecognitionAdapter.setLanguage('hi-IN');
      speechRecognitionAdapter.setCallbacks({
        onResult: (transcript, isFinal) => {
          setCorrectionInput(transcript);
          if (isFinal) {
            handleApplyCorrection(transcript);
          }
        },
        onError: () => setIsListeningCorrection(false),
        onStateChange: () => {},
      });
      speechRecognitionAdapter.start();
    }
  };

  const confirmAndSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/brief/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          briefId,
          appointmentToken: token,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Confirmation failed');

      router.push(`/patient/success/${sessionId}?token=${token}`);
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  };

  return (
    <main className="max-w-xl mx-auto px-4 py-8 w-full flex-1">
      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Review Clinical Brief</h1>
        <p className="text-xs text-slate-600 mt-1">
          Verify your reported details before sending them to your doctor.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
        {/* Read Summary Aloud Card */}
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
            <div className="text-xs">
              <p className="font-bold text-slate-900">Spoken Summary Read-Back</p>
              <p className="text-teal-800">Listen to the assistant read your brief aloud.</p>
            </div>
          </div>
          <button
            onClick={readSummaryAloud}
            disabled={isReadingSummary}
            className="px-3 py-1.5 bg-teal-600 text-white rounded-lg font-bold text-xs hover:bg-teal-700 transition"
          >
            {isReadingSummary ? 'Speaking...' : 'Read Aloud'}
          </button>
        </div>

        {/* Structured Summary Cards */}
        <div className="space-y-3">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
            <span className="font-bold text-slate-500 uppercase text-[10px]">Chief Concern & Duration</span>
            <p className="font-bold text-slate-900 text-sm">{extractedFields.chief_complaint}</p>
            <p className="text-teal-700 font-semibold">Duration: {extractedFields.symptom_duration}</p>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
            <span className="font-bold text-slate-500 uppercase text-[10px]">Reported Medications</span>
            <p className="font-bold text-slate-900">{extractedFields.reported_medication}</p>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
            <span className="font-bold text-slate-500 uppercase text-[10px]">Pre-Existing Conditions</span>
            <p className="font-bold text-slate-900">{extractedFields.existing_conditions}</p>
          </div>
        </div>

        {/* Voice Correction Input */}
        <div className="border-t border-slate-100 pt-4 space-y-3">
          <label className="block text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Edit3 className="w-3.5 h-3.5 text-teal-600" />
            <span>Need to correct something? (e.g. "Teen nahi, paanch din se bukhar hai")</span>
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              value={correctionInput}
              onChange={(e) => setCorrectionInput(e.target.value)}
              placeholder='Say or type correction...'
              className="flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
            />

            <button
              type="button"
              onClick={toggleCorrectionMic}
              className={`p-2.5 rounded-xl border text-white font-semibold transition ${
                isListeningCorrection
                  ? 'bg-red-600 border-red-700 animate-pulse'
                  : 'bg-teal-600 hover:bg-teal-700 border-teal-700'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleApplyCorrection(correctionInput)}
              className="px-3.5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
            >
              Update
            </button>
          </div>
        </div>

        {/* Final Confirmation Button */}
        <div className="pt-2">
          <button
            onClick={confirmAndSubmit}
            disabled={isSubmitting}
            className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm shadow-md shadow-teal-600/20 transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isSubmitting ? 'Sharing with Doctor...' : 'Confirm and Share with Doctor'}</span>
          </button>
        </div>
      </div>
    </main>
  );
}

export default function PatientReviewPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs">Loading review summary...</div>}>
        <PatientReviewContent />
      </Suspense>
    </div>
  );
}
