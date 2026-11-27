'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { CheckCircle, Clock, Stethoscope, ArrowRight, ShieldCheck } from 'lucide-react';

function PatientSuccessContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || 'MB-1042';

  return (
    <main className="max-w-md mx-auto px-4 py-12 w-full flex-1 text-center">
      <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-4 shadow-sm animate-bounce">
        <CheckCircle className="w-8 h-8" />
      </div>

      <h1 className="text-2xl font-extrabold text-slate-900">Medical Brief Submitted</h1>

      <div className="my-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
          <Clock className="w-3.5 h-3.5 text-teal-600" />
          <span>Status: Ready for Doctor Review</span>
        </div>

        <p className="text-sm font-semibold text-slate-700 leading-relaxed">
          Your medical brief has been shared with your assigned doctor. Please wait for your appointment call outside the cabin.
        </p>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-600 flex items-center justify-between">
          <span>Appointment Token</span>
          <strong className="text-teal-700 font-mono text-sm">{token}</strong>
        </div>
      </div>

      <div className="space-y-3">
        <Link
          href="/demo"
          className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition"
        >
          <Stethoscope className="w-4 h-4 text-teal-400" />
          <span>Switch to Doctor Dashboard View (Demo)</span>
        </Link>

        <Link
          href="/"
          className="inline-block text-xs font-semibold text-slate-500 hover:text-slate-800 transition"
        >
          Return to Home
        </Link>
      </div>
    </main>
  );
}

export default function PatientSuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs">Loading success status...</div>}>
        <PatientSuccessContent />
      </Suspense>
    </div>
  );
}
