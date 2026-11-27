'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  AlertTriangle,
  FileText,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  ShieldCheck,
  Edit3,
  User,
  Activity,
  Pill,
  AlertCircle,
  Check,
} from 'lucide-react';
import { ClinicalBrief, ConversationMessage, MedicalDocument } from '@/types';

interface ClinicalBriefViewProps {
  brief: ClinicalBrief;
  messages: ConversationMessage[];
  documents: MedicalDocument[];
}

export function ClinicalBriefView({ brief, messages, documents }: ClinicalBriefViewProps) {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState<boolean>(brief.doctorVerified);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [verifiedFields, setVerifiedFields] = useState<Record<string, boolean>>({});
  const [isCompleting, setIsCompleting] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const toggleFieldVerify = (key: string) => {
    setVerifiedFields((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const markConsultationComplete = async () => {
    setIsCompleting(true);
    try {
      await fetch('/api/doctor/consultation/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appointmentId: brief.appointmentId }),
      });
      setIsCompleted(true);
      setTimeout(() => {
        router.push('/doctor/dashboard');
      }, 1500);
    } catch (e) {
      console.error(e);
      setIsCompleting(false);
    }
  };

  const getSourceBadge = (source: string) => {
    switch (source) {
      case 'patient_reported':
        return <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-semibold px-2 py-0.5 rounded">Patient Reported</span>;
      case 'document_extracted':
        return <span className="bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-semibold px-2 py-0.5 rounded">Doc Extracted</span>;
      case 'patient_confirmed':
        return <span className="bg-green-50 text-green-700 border border-green-200 text-[10px] font-semibold px-2 py-0.5 rounded">Patient Confirmed</span>;
      case 'doctor_verified':
        return <span className="bg-teal-50 text-teal-700 border border-teal-200 text-[10px] font-semibold px-2 py-0.5 rounded">Verified</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded">Reported</span>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Prominent Safety Disclaimer Banner */}
      <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 flex items-center justify-between gap-3 text-amber-900">
        <div className="flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <p className="text-xs font-bold">
            AI-Generated Clinical Brief — Requires Physician Verification
          </p>
        </div>
        <span className="text-[11px] font-medium text-amber-700 bg-amber-100 px-2.5 py-1 rounded-lg">
          Hackathon Prototype
        </span>
      </div>

      {/* Patient Workspace Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xl">
            {brief.patientName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-slate-900">{brief.patientName}</h1>
              <span className="text-xs font-extrabold bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full">
                Token: {brief.appointmentToken}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Age: {brief.patientAge} yrs • Department: {brief.department} • Assigned: {brief.doctorName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsVerified(!isVerified)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              isVerified
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isVerified ? 'Brief Verified' : 'Mark Verified'}</span>
          </button>

          <button
            onClick={markConsultationComplete}
            disabled={isCompleting || isCompleted}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span>{isCompleted ? 'Consultation Completed!' : isCompleting ? 'Completing...' : 'Complete Consultation'}</span>
          </button>
        </div>
      </div>

      {/* Section 1: At A Glance Executive Summary */}
      <div className="bg-teal-900 text-white rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 text-teal-300 font-bold text-xs uppercase tracking-wider mb-2">
          <Activity className="w-4 h-4" />
          <span>At A Glance Summary</span>
        </div>
        <p className="text-sm sm:text-base font-medium leading-relaxed">
          {brief.structuredData.atAGlanceSummary}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 2: Chief Complaint & Timeline */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <User className="w-4 h-4 text-teal-600" />
              Chief Complaint & Progression
            </h2>
            {getSourceBadge('patient_confirmed')}
          </div>

          <div className="bg-slate-50 rounded-xl p-3.5">
            <p className="text-xs text-slate-500 font-semibold uppercase">Primary Concern</p>
            <p className="text-sm font-bold text-slate-900 mt-0.5">
              {brief.structuredData.chiefComplaint.value}
            </p>
            <div className="mt-2 flex gap-4 text-xs text-slate-600 font-medium">
              <span>Duration: <strong className="text-slate-900">{brief.structuredData.chiefComplaint.duration}</strong></span>
              <span>Severity: <strong className="text-slate-900">{brief.structuredData.chiefComplaint.severity}</strong></span>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-xs font-bold text-slate-700 mb-2">Symptom Timeline</h3>
            <div className="space-y-2">
              {brief.structuredData.symptomTimeline.map((item, idx) => (
                <div key={idx} className="border-l-2 border-teal-500 pl-3 py-1 text-xs">
                  <p className="font-bold text-slate-900">{item.symptom} ({item.duration})</p>
                  <p className="text-slate-500">{item.progression}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 3: Medications & Allergies */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Pill className="w-4 h-4 text-teal-600" />
              Medications & Known Allergies
            </h2>
          </div>

          {/* Medications */}
          <div>
            <h3 className="text-xs font-bold text-slate-700 mb-2">Current Medications</h3>
            <div className="space-y-2">
              {brief.structuredData.currentMedications.map((med, idx) => (
                <div key={idx} className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl text-xs">
                  <div>
                    <p className="font-bold text-slate-900">{med.name}</p>
                    <p className="text-slate-500">{med.dosage} • {med.timing}</p>
                  </div>
                  {getSourceBadge(med.source)}
                </div>
              ))}
            </div>
          </div>

          {/* Allergies */}
          <div>
            <h3 className="text-xs font-bold text-slate-700 mb-2">Allergies</h3>
            <div className="space-y-2">
              {brief.structuredData.allergies.map((all, idx) => (
                <div key={idx} className="flex items-center justify-between bg-red-50 border border-red-200 p-2.5 rounded-xl text-xs text-red-900">
                  <div>
                    <p className="font-bold">{all.allergen}</p>
                    {all.reaction && <p className="text-red-700">{all.reaction}</p>}
                  </div>
                  <span className="text-[10px] font-bold bg-red-100 text-red-800 px-2 py-0.5 rounded">Allergy</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Document OCR & Lab Values */}
      {brief.structuredData.labValues && brief.structuredData.labValues.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-teal-600" />
              Extracted Medical Reports & Lab Values
            </h2>
            {getSourceBadge('document_extracted')}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {brief.structuredData.labValues.map((lab, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border text-xs ${
                  lab.isAbnormal
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-slate-900">{lab.testName}</span>
                  {lab.isAbnormal && (
                    <span className="text-[9px] font-extrabold bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded uppercase">
                      Abnormal
                    </span>
                  )}
                </div>
                <p className="text-sm font-black text-slate-900">{lab.result}</p>
                {lab.referenceRange && (
                  <p className="text-[10px] text-slate-500 mt-1">Ref: {lab.referenceRange}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 5: Original Conversation Transcript Accordion */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <button
          onClick={() => setShowTranscript(!showTranscript)}
          className="w-full px-5 py-4 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition text-xs font-bold text-slate-700"
        >
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-teal-600" />
            <span>Original Patient Conversation Transcript ({messages.length} exchanges)</span>
          </div>
          {showTranscript ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showTranscript && (
          <div className="p-5 space-y-3 max-h-80 overflow-y-auto divide-y divide-slate-100">
            {messages.map((msg) => (
              <div key={msg.id} className="pt-2 text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className={`font-bold ${msg.sender === 'ai' ? 'text-teal-700' : 'text-slate-900'}`}>
                    {msg.sender === 'ai' ? 'MediBrief Assistant' : brief.patientName}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-slate-700 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-200/60">
                  "{msg.text}"
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
