'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  CheckCircle,
  Settings,
  Stethoscope,
  LogOut,
  HelpCircle,
} from 'lucide-react';

export function DoctorSidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Overview', href: '/doctor/dashboard', icon: LayoutDashboard },
    { name: 'Patient Queue', href: '/doctor/dashboard?tab=queue', icon: Users },
    { name: 'Completed', href: '/doctor/dashboard?tab=completed', icon: CheckCircle },
    { name: 'Settings', href: '/doctor/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col justify-between hidden md:flex">
      <div>
        {/* Brand */}
        <div className="flex items-center gap-3 px-2 py-4 mb-6 border-b border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-slate-900 font-bold">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight">MediBrief AI</h1>
            <p className="text-[10px] text-teal-400 font-medium">Doctor Workspace</p>
          </div>
        </div>

        {/* Doctor Info */}
        <div className="bg-slate-800/80 rounded-xl p-3 mb-6 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-xs">
            DS
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">Dr. Sharma</p>
            <p className="text-[11px] text-slate-400 truncate">General Medicine</p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div>
        <Link
          href="/"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800 hover:text-white transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Workspace</span>
        </Link>
      </div>
    </aside>
  );
}
