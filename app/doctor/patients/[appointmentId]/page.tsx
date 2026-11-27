'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DoctorSidebar } from '@/components/doctor/sidebar';
import { ClinicalBriefView } from '@/components/doctor/clinical-brief-view';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ClinicalBrief, ConversationMessage, MedicalDocument } from '@/types';

export default function PatientWorkspacePage() {
  const params = useParams();
  const router = useRouter();
  const appointmentId = (params?.appointmentId as string) || 'apt-1042';

  const [brief, setBrief] = useState<ClinicalBrief | null>(null);
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [documents, setDocuments] = useState<MedicalDocument[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchBriefData();
  }, [appointmentId]);

  const fetchBriefData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/doctor/brief/${appointmentId}`);
      const data = await res.json();
      if (data.brief) {
        setBrief(data.brief);
        setMessages(data.messages || []);
        setDocuments(data.documents || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <DoctorSidebar />

      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto overflow-y-auto">
        <button
          onClick={() => router.push('/doctor/dashboard')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-teal-700 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Patient Queue</span>
        </button>

        {isLoading ? (
          <div className="p-12 text-center text-xs text-slate-500 flex flex-col items-center gap-2">
            <Loader2 className="w-6 h-6 text-teal-600 animate-spin" />
            <span>Loading Clinical Brief Workspace...</span>
          </div>
        ) : brief ? (
          <ClinicalBriefView brief={brief} messages={messages} documents={documents} />
        ) : (
          <div className="p-8 bg-white border border-slate-200 rounded-2xl text-center text-xs text-slate-500">
            Clinical Brief record not found for this appointment.
          </div>
        )}
      </main>
    </div>
  );
}
