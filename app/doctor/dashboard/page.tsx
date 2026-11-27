'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { DoctorSidebar } from '@/components/doctor/sidebar';
import {
  Users,
  Clock,
  CheckCircle2,
  FileCheck2,
  AlertCircle,
  Search,
  Filter,
  RefreshCw,
  ArrowUpRight,
  ShieldAlert,
} from 'lucide-react';
import { Appointment, AppointmentStatus } from '@/types';

export default function DoctorDashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchAppointments();
  }, [statusFilter, searchQuery]);

  const fetchAppointments = async () => {
    setIsLoading(true);
    try {
      const query = new URLSearchParams({
        status: statusFilter,
        search: searchQuery,
      }).toString();

      const res = await fetch(`/api/doctor/appointments?${query}`);
      const data = await res.json();
      if (data.appointments) {
        setAppointments(data.appointments);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case 'ready_for_review':
        return (
          <span className="bg-teal-100 text-teal-800 text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
            ● Brief Ready
          </span>
        );
      case 'intake_in_progress':
        return (
          <span className="bg-blue-100 text-blue-800 text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 animate-pulse">
            ● Intake Active
          </span>
        );
      case 'staff_help_requested':
        return (
          <span className="bg-amber-100 text-amber-900 text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
            ▲ Staff Alert
          </span>
        );
      case 'under_consultation':
        return (
          <span className="bg-indigo-100 text-indigo-800 text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
            ● In Consultation
          </span>
        );
      case 'completed':
        return (
          <span className="bg-slate-100 text-slate-700 text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
            ✓ Completed
          </span>
        );
      default:
        return (
          <span className="bg-slate-100 text-slate-600 text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
            ○ Waiting
          </span>
        );
    }
  };

  // Stats calculation
  const total = appointments.length;
  const readyCount = appointments.filter((a) => a.status === 'ready_for_review').length;
  const activeCount = appointments.filter((a) => a.status === 'intake_in_progress').length;
  const alertCount = appointments.filter((a) => a.status === 'staff_help_requested').length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <DoctorSidebar />

      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Good morning, Dr. Sharma</h1>
            <p className="text-xs text-slate-500 mt-1">General Medicine OPD Queue • Today's Consultations</p>
          </div>

          <button
            onClick={fetchAppointments}
            className="self-start sm:self-auto px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition flex items-center gap-1.5 shadow-2xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-teal-600 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Sync Queue</span>
          </button>
        </div>

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Briefs Ready</span>
              <FileCheck2 className="w-5 h-5 text-teal-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">{readyCount}</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Intake Active</span>
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">{activeCount}</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Staff Alerts</span>
              <ShieldAlert className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">{alertCount}</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Completed</span>
              <CheckCircle2 className="w-5 h-5 text-slate-400" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">{completedCount}</p>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search patient or token..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Statuses</option>
              <option value="ready_for_review">Ready for Review</option>
              <option value="intake_in_progress">Intake in Progress</option>
              <option value="staff_help_requested">Staff Assistance</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Patient Queue Table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4">Token</th>
                  <th className="py-3.5 px-4">Patient Name</th>
                  <th className="py-3.5 px-4">Age</th>
                  <th className="py-3.5 px-4">Appointment Time</th>
                  <th className="py-3.5 px-4">Chief Complaint</th>
                  <th className="py-3.5 px-4">Intake Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 font-bold font-mono text-teal-700">{apt.appointmentToken}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{apt.patientName}</td>
                    <td className="py-3.5 px-4">{apt.age} yrs</td>
                    <td className="py-3.5 px-4 text-slate-500">{apt.appointmentTime}</td>
                    <td className="py-3.5 px-4 max-w-xs truncate text-slate-600">{apt.chiefComplaint || 'Intake gathering details...'}</td>
                    <td className="py-3.5 px-4">{getStatusBadge(apt.status)}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/doctor/patients/${apt.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] transition shadow-2xs"
                      >
                        <span>Open Brief</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
