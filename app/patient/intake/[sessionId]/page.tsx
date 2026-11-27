'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import { VoiceInterface } from '@/components/voice/voice-interface';
import { Language } from '@/types';

function VoiceIntakeContent() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const sessionId = (params?.sessionId as string) || 'session-1042';
  const token = searchParams.get('token') || 'MB-1042';
  const lang = (searchParams.get('lang') as Language) || 'hinglish';

  const handleIntakeComplete = (extractedFields: Record<string, string>) => {
    // Navigate to Document Upload or Review
    const query = new URLSearchParams({
      token,
      lang,
      fields: JSON.stringify(extractedFields),
    }).toString();

    router.push(`/patient/documents/${sessionId}?${query}`);
  };

  return (
    <VoiceInterface
      sessionId={sessionId}
      appointmentToken={token}
      initialLanguage={lang}
      patientName="Ananya Rao"
      doctorName="Dr. Sharma"
      onComplete={handleIntakeComplete}
    />
  );
}

export default function PatientIntakePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Suspense fallback={<div className="p-8 text-center text-xs">Loading voice assistant...</div>}>
        <VoiceIntakeContent />
      </Suspense>
    </div>
  );
}
