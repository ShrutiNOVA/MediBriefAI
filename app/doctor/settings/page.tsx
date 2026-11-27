'use client';

import React from 'react';
import { DoctorSidebar } from '@/components/doctor/sidebar';
import { Settings, Stethoscope, Bell, Shield, Key } from 'lucide-react';

export default function DoctorSettingsPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <DoctorSidebar />

      <main className="flex-1 p-6 md:p-8 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Doctor Workspace Settings</h1>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
            <div className="w-12 h-12 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-lg">
              DS
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Dr. Sharma</h2>
              <p className="text-xs text-slate-500">General Medicine • Senior Consultant</p>
            </div>
          </div>

          <div className="space-y-4 text-xs text-slate-700">
            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl">
              <div>
                <p className="font-bold text-slate-900">Real-time Queue Sync</p>
                <p className="text-slate-500">Receive instant updates when patients confirm intake briefs</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-teal-600 rounded" />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl">
              <div>
                <p className="font-bold text-slate-900">Emergency Staff Escalation Notifications</p>
                <p className="text-slate-500">Sound alert when high severity symptoms are flagged</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-teal-600 rounded" />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl">
              <div>
                <p className="font-bold text-slate-900">Default Intake Language</p>
                <p className="text-slate-500">Primary consultation dialect preference</p>
              </div>
              <span className="font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">Hinglish / Hindi</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
