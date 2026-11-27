'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import {
  QrCode,
  Globe,
  User,
  Shield,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Stethoscope,
} from 'lucide-react';
import { Language } from '@/types';

export default function PatientCheckInPage() {
  const router = useRouter();
  const [tokenInput, setTokenInput] = useState<string>('MB-1042');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('hinglish');
  const [validatedAppointment, setValidatedAppointment] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const languages = [
    { code: 'hinglish', name: 'Hinglish', native: 'Hindi + English', desc: 'Popular in OPDs' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी', desc: 'निःशुल्क हिंदी सहायता' },
    { code: 'en', name: 'English', native: 'English', desc: 'Standard English' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', desc: 'ಕನ್ನಡ ಧ್ವನಿ ಸಂವಾದ' },
  ];

  const handleValidateToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenInput.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/appointments/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tokenInput.trim() }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid token');

      setValidatedAppointment(data.appointment);
    } catch (err: any) {
      setError(err.message || 'Validation failed');
    } finally {
      setIsLoading(false);
    }
  };

  const proceedToConsent = () => {
    if (!validatedAppointment) return;
    // Redirect to consent page with token and language parameters
    router.push(
      `/patient/consent?token=${validatedAppointment.appointmentToken}&lang=${selectedLanguage}`
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="max-w-xl mx-auto px-4 py-8 w-full flex-1">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-3">
            <QrCode className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Patient Check-In</h1>
          <p className="text-xs text-slate-600 mt-1">
            Enter your appointment token from your receipt or scan QR code.
          </p>
        </div>

        {/* Token Validation Form */}
        {!validatedAppointment ? (
          <form onSubmit={handleValidateToken} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Appointment Token / Token Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value.toUpperCase())}
                  placeholder="e.g. MB-1042"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl font-mono text-base font-bold text-slate-900 uppercase focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Demo Token available: <strong className="text-teal-700">MB-1042</strong> (Ananya Rao)
              </p>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !tokenInput.trim()}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-sm transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? 'Validating Token...' : 'Verify Appointment'}
            </button>
          </form>
        ) : (
          /* Appointment Verified Details Card */
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Appointment Confirmed</h3>
                  <p className="text-xs text-teal-800">Token: <strong>{validatedAppointment.appointmentToken}</strong></p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl">
              <div>
                <span className="text-slate-500 font-semibold block">Patient Name</span>
                <span className="font-bold text-slate-900 text-sm">{validatedAppointment.patientName}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">Assigned Doctor</span>
                <span className="font-bold text-slate-900 text-sm">{validatedAppointment.doctorName}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">Department</span>
                <span className="font-bold text-slate-900">{validatedAppointment.department}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">Appointment Time</span>
                <span className="font-bold text-slate-900">{validatedAppointment.appointmentTime}</span>
              </div>
            </div>

            {/* Language Selection Grid */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-teal-600" />
                <span>Select Spoken Language for AI Assistant</span>
              </label>

              <div className="grid grid-cols-2 gap-3">
                {languages.map((lang) => (
                  <button
                    type="button"
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code as Language)}
                    className={`p-3.5 rounded-xl border text-left transition ${
                      selectedLanguage === lang.code
                        ? 'border-teal-600 bg-teal-50/80 ring-2 ring-teal-500/20'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-bold text-slate-900 text-xs">{lang.name}</p>
                    <p className="text-xs text-teal-700 font-semibold mt-0.5">{lang.native}</p>
                    <p className="text-[10px] text-slate-500 mt-1">{lang.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={proceedToConsent}
              className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm shadow-sm transition flex items-center justify-center gap-2"
            >
              <span>Continue to Consent & Privacy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
