'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Mic,
  MicOff,
  Volume2,
  RotateCcw,
  Pause,
  Play,
  Keyboard,
  HelpCircle,
  Send,
  AlertCircle,
  CheckCircle2,
  FileText,
  Globe,
} from 'lucide-react';
import { Language } from '@/types';
import { speechRecognitionAdapter, MicState } from '@/lib/speech/speech-recognition';
import { ttsAdapter } from '@/lib/speech/speech-synthesis';
import { AudioWaveform } from './audio-waveform';

interface VoiceInterfaceProps {
  sessionId: string;
  appointmentToken: string;
  initialLanguage: Language;
  patientName: string;
  doctorName: string;
  onComplete: (extractedFields: Record<string, string>) => void;
}

export function VoiceInterface({
  sessionId,
  appointmentToken,
  initialLanguage,
  patientName,
  doctorName,
  onComplete,
}: VoiceInterfaceProps) {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [micState, setMicState] = useState<MicState>('idle');
  const [volume, setVolume] = useState<number>(0);
  const [liveTranscript, setLiveTranscript] = useState<string>('');
  const [currentQuestion, setCurrentQuestion] = useState<string>(
    language === 'hi' || language === 'hinglish'
      ? 'Namaste! Main MediBrief hoon. Doctor se milne se pehle, aap mujhe bata sakte hain ki aapko kya takleef ho rahi hai?'
      : 'Hello! I am MediBrief. Before seeing the doctor, could you please share what brings you in today?'
  );

  const [conversation, setConversation] = useState<Array<{ sender: 'ai' | 'patient'; text: string }>>([
    { sender: 'ai', text: currentQuestion },
  ]);

  const [extractedFields, setExtractedFields] = useState<Record<string, string>>({});
  const [progress, setProgress] = useState<number>(20);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);
  const [textInput, setTextInput] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isStaffAlertSent, setIsStaffAlertSent] = useState<boolean>(false);

  // Initialize Speech Adapters
  useEffect(() => {
    speechRecognitionAdapter.setLanguage(language);
    speechRecognitionAdapter.setCallbacks({
      onResult: (transcript, isFinal) => {
        setLiveTranscript(transcript);
        if (isFinal && transcript.trim().length > 0) {
          handlePatientInput(transcript.trim());
          setLiveTranscript('');
        }
      },
      onError: (err) => {
        setErrorMessage(err);
        setMicState('error');
      },
      onStateChange: (state) => {
        setMicState(state);
      },
      onVolumeChange: (vol) => {
        setVolume(vol);
      },
    });

    // Speak initial prompt
    speakText(currentQuestion);

    return () => {
      speechRecognitionAdapter.stop();
      ttsAdapter.stop();
    };
  }, []);

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    speechRecognitionAdapter.setLanguage(newLang);
  };

  const speakText = (text: string) => {
    speechRecognitionAdapter.pauseForTTS();
    setMicState('speaking');

    ttsAdapter.speak(text, {
      language,
      onEnd: () => {
        setMicState('idle');
        speechRecognitionAdapter.resumeAfterTTS();
      },
    });
  };

  const toggleMic = () => {
    setErrorMessage(null);
    if (micState === 'listening') {
      speechRecognitionAdapter.stop();
    } else {
      ttsAdapter.stop();
      speechRecognitionAdapter.start();
    }
  };

  const replayQuestion = () => {
    speakText(currentQuestion);
  };

  const handlePatientInput = async (inputText: string) => {
    if (!inputText.trim()) return;

    setMicState('processing');
    speechRecognitionAdapter.stop();

    setConversation((prev) => [...prev, { sender: 'patient', text: inputText }]);

    try {
      const res = await fetch('/api/intake/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          userText: inputText,
          language,
          extractedFields,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to process message');

      const aiResponse = data.aiResponse;
      const updatedFields = { ...extractedFields, ...aiResponse.extractedFields };
      setExtractedFields(updatedFields);

      // Update progress
      const fieldCount = Object.keys(updatedFields).length;
      const newProgress = Math.min(100, Math.max(25, fieldCount * 25));
      setProgress(newProgress);

      if (aiResponse.staffReviewRequired) {
        setIsStaffAlertSent(true);
      }

      setCurrentQuestion(aiResponse.replyText);
      setConversation((prev) => [...prev, { sender: 'ai', text: aiResponse.replyText }]);

      speakText(aiResponse.replyText);

      if (aiResponse.intakeComplete || newProgress >= 100) {
        setTimeout(() => {
          onComplete(updatedFields);
        }, 4000);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Error processing response');
      setMicState('idle');
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (textInput.trim()) {
      handlePatientInput(textInput.trim());
      setTextInput('');
    }
  };

  const requestStaffAssistance = async () => {
    try {
      await fetch('/api/staff/assistance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentToken,
          reason: 'Patient requested staff assistance during voice intake.',
        }),
      });
      setIsStaffAlertSent(true);
    } catch (e) {
      console.warn('Failed to alert staff:', e);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col min-h-[calc(100vh-5rem)] justify-between">
      {/* Header Bar */}
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white font-bold">
              MB
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Token:</span>
                <span className="text-xs font-extrabold bg-teal-100 text-teal-800 px-2 py-0.5 rounded">
                  {appointmentToken}
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">Patient: {patientName} • Dr. {doctorName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-slate-400" />
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value as Language)}
              className="text-xs font-semibold bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="hinglish">Hinglish</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
            </select>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-4">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mb-1.5">
            <span>Intake Completion</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-teal-600 h-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Emergency Alert Banner */}
      {isStaffAlertSent && (
        <div className="my-4 bg-amber-50 border border-amber-300 rounded-xl p-3.5 flex items-center gap-3 text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <div className="text-xs">
            <p className="font-bold">Hospital Desk Alerted</p>
            <p className="text-amber-700">A hospital staff member has been requested for assistance.</p>
          </div>
        </div>
      )}

      {/* Central Question Display Card */}
      <div className="my-6 bg-white border border-slate-200 shadow-sm rounded-2xl p-6 relative">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="inline-flex items-center gap-1.5 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-bold">
            <Volume2 className="w-3.5 h-3.5" />
            <span>AI Assistant</span>
          </div>

          <button
            onClick={replayQuestion}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-teal-600 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay</span>
          </button>
        </div>

        <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
          "{currentQuestion}"
        </h2>

        {/* Dynamic Waveform Visualizer */}
        <AudioWaveform
          volume={volume}
          isListening={micState === 'listening'}
          isSpeaking={micState === 'speaking'}
        />
      </div>

      {/* Live Transcript Display */}
      {liveTranscript && (
        <div className="mb-4 bg-teal-50/70 border border-teal-200 rounded-xl p-3 text-center">
          <p className="text-xs text-teal-800 font-semibold italic">
            "{liveTranscript}..."
          </p>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Microphone & Main Action Controls */}
      <div className="flex flex-col items-center gap-4">
        {/* State Indicator */}
        <div className="text-xs font-bold uppercase tracking-wider">
          {micState === 'listening' && <span className="text-teal-600 animate-pulse">● Listening to you...</span>}
          {micState === 'processing' && <span className="text-indigo-600">● Processing information...</span>}
          {micState === 'speaking' && <span className="text-teal-700">● Assistant Speaking...</span>}
          {micState === 'idle' && <span className="text-slate-400">Tap microphone to speak</span>}
          {micState === 'error' && <span className="text-red-600">Microphone issue</span>}
        </div>

        {/* Large Central Microphone Button */}
        <div className="relative">
          <button
            onClick={toggleMic}
            disabled={micState === 'processing'}
            className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center transition-all shadow-lg ${
              micState === 'listening'
                ? 'bg-teal-600 text-white animate-mic-pulse ring-8 ring-teal-100 scale-105'
                : micState === 'speaking'
                ? 'bg-indigo-600 text-white ring-4 ring-indigo-100'
                : 'bg-teal-600 hover:bg-teal-700 text-white active:scale-95'
            }`}
          >
            {micState === 'listening' ? (
              <Mic className="w-10 h-10 animate-bounce" />
            ) : micState === 'speaking' ? (
              <Volume2 className="w-10 h-10" />
            ) : (
              <Mic className="w-10 h-10" />
            )}
          </button>
        </div>

        {/* Secondary Auxiliary Controls */}
        <div className="flex items-center justify-center gap-3 w-full max-w-md pt-2">
          <button
            type="button"
            onClick={() => setShowKeyboard(!showKeyboard)}
            className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <Keyboard className="w-4 h-4 text-slate-500" />
            <span>{showKeyboard ? 'Hide Text Input' : 'Type Answers'}</span>
          </button>

          <button
            type="button"
            onClick={requestStaffAssistance}
            className="flex-1 py-2.5 px-3 rounded-xl border border-amber-200 bg-amber-50/60 text-amber-800 hover:bg-amber-100 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <HelpCircle className="w-4 h-4 text-amber-600" />
            <span>Request Assistance</span>
          </button>
        </div>

        {/* Keyboard Input Fallback */}
        {showKeyboard && (
          <form onSubmit={handleTextSubmit} className="w-full max-w-md mt-2 flex gap-2">
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Type your response here..."
              className="flex-1 px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="submit"
              disabled={!textInput.trim()}
              className="px-4 py-2.5 bg-teal-600 text-white rounded-xl font-semibold text-xs hover:bg-teal-700 disabled:opacity-50 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
