'use client';

import Link from 'next/link';
import { Stethoscope, User, ShieldCheck, PlayCircle } from 'lucide-react';

export function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-sm group-hover:bg-teal-700 transition">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">MediBrief <span className="text-teal-600">AI</span></span>
            <p className="text-[10px] text-slate-500 font-medium -mt-1">Less paperwork. More patient care.</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition"
          >
            <PlayCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>Interactive Demo</span>
          </Link>

          <Link
            href="/patient/check-in"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 shadow-sm transition"
          >
            <User className="w-4 h-4" />
            <span>Patient Check-In</span>
          </Link>

          <Link
            href="/doctor/login"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
          >
            <ShieldCheck className="w-4 h-4 text-slate-500" />
            <span className="hidden sm:inline">Doctor Portal</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
