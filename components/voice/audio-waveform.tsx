'use client';

import React from 'react';

interface AudioWaveformProps {
  volume: number; // 0.0 to 1.0
  isListening: boolean;
  isSpeaking: boolean;
}

export function AudioWaveform({ volume, isListening, isSpeaking }: AudioWaveformProps) {
  const bars = 12;

  return (
    <div className="flex items-center justify-center gap-1.5 h-12 py-2">
      {Array.from({ length: bars }).map((_, i) => {
        // Calculate dynamic height based on volume and animation phase
        let height = 8;
        if (isListening || isSpeaking) {
          const factor = Math.sin((i / bars) * Math.PI) * 0.8 + 0.2;
          const dynamicVol = isListening ? volume : 0.6;
          height = Math.max(8, Math.min(44, Math.round(dynamicVol * 44 * factor + Math.random() * 8)));
        }

        return (
          <span
            key={i}
            className={`w-1.5 rounded-full transition-all duration-150 ${
              isListening
                ? 'bg-teal-600 animate-pulse'
                : isSpeaking
                ? 'bg-indigo-600'
                : 'bg-slate-300'
            }`}
            style={{ height: `${height}px` }}
          />
        );
      })}
    </div>
  );
}
