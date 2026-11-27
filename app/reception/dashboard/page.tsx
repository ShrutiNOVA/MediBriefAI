'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/navbar';
import {
  QrCode,
  UserPlus,
  Clock,
  AlertCircle,
  Plus,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';
import { mockStore } from '@/lib/supabase/mock-store';

export default function ReceptionDashboardPage() {
  const [patientName, setPatientName] = useState<string>('');
  const [patientAge, setPatientAge] = useState<string>('35');
  const [department, setDepartment] = useState<string>('General Medicine');
  const [generatedToken, setGeneratedToken] = useState<string | null>(null);

  const appointments = mockStore.getAllAppointments();

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    const tokenNum = Math.floor(1000 + Math.random() * 9000);
    const token = `MB-${tokenNum}`;

    mockStore.updateAppointmentStatus(token, 'waiting');
    setGeneratedToken(token);
    setPatientName('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8 w-full flex-1 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">OPD Reception Desk</h1>
            <p className="text-xs text-slate-500 mt-1">Token generation & patient check-in management</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create New Token Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm border-b border-slate-100 pb-3">
              <UserPlus className="w-4 h-4 text-teal-600" />
              <span>Register Patient & Generate Token</span>
            </div>

            <form onSubmit={handleCreateAppointment} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Patient Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Verma"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Age</label>
                  <input
                    type="number"
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option>General Medicine</option>
                    <option>Cardiology</option>
                    <option>Orthopedics</option>
                    <option>Pediatrics</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Generate Token & QR</span>
              </button>
            </form>

            {generatedToken && (
              <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl text-center space-y-2">
                <p className="text-xs font-bold text-teal-800">Generated Appointment Token</p>
                <p className="text-2xl font-black text-slate-900 font-mono">{generatedToken}</p>
                <div className="w-24 h-24 bg-white border border-slate-200 rounded-xl mx-auto flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-slate-800" />
                </div>
                <p className="text-[10px] text-slate-500">Scan QR or enter token on patient kiosk</p>
              </div>
            )}
          </div>

          {/* Active Intake Monitor Table */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-600" />
                Live OPD Intake Tracker
              </h2>
              <span className="text-xs text-slate-500 font-semibold">{appointments.length} Tokens Active</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                    <th className="py-2.5 px-3">Token</th>
                    <th className="py-2.5 px-3">Patient</th>
                    <th className="py-2.5 px-3">Time</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {appointments.map((apt) => (
                    <tr key={apt.id}>
                      <td className="py-2.5 px-3 font-mono font-bold text-teal-700">{apt.appointmentToken}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{apt.patientName}</td>
                      <td className="py-2.5 px-3 text-slate-500">{apt.appointmentTime}</td>
                      <td className="py-2.5 px-3">
                        <span className="bg-teal-50 text-teal-800 font-bold px-2 py-0.5 rounded text-[10px]">
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
