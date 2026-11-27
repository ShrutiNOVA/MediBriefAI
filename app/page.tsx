import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import {
  Mic,
  FileCheck2,
  Stethoscope,
  Clock,
  ShieldCheck,
  Globe,
  ArrowRight,
  Sparkles,
  Users,
  CheckCircle2,
  PlayCircle,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 bg-gradient-to-b from-teal-50/60 via-slate-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/80 text-teal-800 text-xs font-semibold mb-6 border border-teal-200">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Outpatient Pre-Intake Engine for Indian Healthcare</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
            Turn waiting time into <span className="text-teal-600">better healthcare.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            MediBrief AI helps patients share their medical concerns before consultation, giving doctors meaningful context when it matters most.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <Link
              href="/patient/check-in"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 shadow-md shadow-teal-600/20 flex items-center justify-center gap-2 transition"
            >
              <span>Start Patient Intake</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/doctor/login"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 flex items-center justify-center gap-2 transition"
            >
              <Stethoscope className="w-4 h-4 text-teal-400" />
              <span>Doctor Login</span>
            </Link>
          </div>

          <div className="mt-5">
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 hover:text-teal-900 underline underline-offset-4 transition"
            >
              <PlayCircle className="w-4 h-4 text-amber-600" />
              <span>Try Interactive Hackathon Demo (No API key needed)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Simple Explanation: Speak -> Confirm -> Consult */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              How MediBrief AI Works
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Transforming OPD waiting rooms into productive consultation preparation in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-center hover:border-teal-300 transition">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                1
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md mb-2">
                <Mic className="w-3.5 h-3.5" />
                <span>Speak</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Multilingual Voice Intake</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Patients converse with an empathetic voice assistant in English, Hindi, Hinglish, or Kannada while waiting in the OPD.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-center hover:border-teal-300 transition">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                2
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md mb-2">
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Confirm</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Review & Correct</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Patients review the captured summary, upload previous lab reports, correct details via voice, and grant explicit consent.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-center hover:border-teal-300 transition">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                3
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md mb-2">
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Consult</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Doctor Workspace</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The doctor receives a verified, structured clinical brief before the consultation begins, saving precious time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Multilingual & Safety Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-100 text-teal-800 text-xs font-bold">
              <Globe className="w-4 h-4" />
              <span>Designed for India</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Breaking Language Barriers in Overcrowded OPDs
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              In high-volume Indian hospitals, patients often struggle to communicate symptoms clearly due to stress, time constraints, or regional language differences. MediBrief AI listens in the patient's spoken tongue and translates key information into structured clinical briefs for physicians.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Supports English, Hindi, Hinglish, and Kannada</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Processes prescriptions, discharge summaries & lab report OCR</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Immediate emergency symptom escalation to hospital desk</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <ShieldCheck className="w-6 h-6 text-teal-600" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Clinical Safety & Privacy Guardrails</h3>
                <p className="text-[11px] text-slate-500">Built with physician oversight in mind</p>
              </div>
            </div>
            <div className="space-y-3 text-xs text-slate-600">
              <p>
                <strong className="text-slate-900">Non-Diagnostic:</strong> MediBrief AI does not diagnose diseases, recommend prescriptions, or replace medical staff.
              </p>
              <p>
                <strong className="text-slate-900">Physician Verification:</strong> Every clinical brief must be explicitly verified by the attending doctor.
              </p>
              <p>
                <strong className="text-slate-900">Consent-Driven:</strong> Information is only stored and transmitted after explicit patient authorization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-400 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 MediBrief AI. Hackathon Prototype. Less paperwork. More patient care.</p>
          <div className="flex gap-4 font-semibold text-slate-300">
            <Link href="/patient/check-in" className="hover:text-white">Patient Check-In</Link>
            <Link href="/doctor/login" className="hover:text-white">Doctor Portal</Link>
            <Link href="/reception/login" className="hover:text-white">Receptionist Portal</Link>
            <Link href="/demo" className="text-amber-400 hover:text-amber-300">Interactive Demo</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
