export interface TTSOptions {
  language?: string;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: any) => void;
}

export class SpeechSynthesisAdapter {
  private synth: SpeechSynthesis | null = null;
  private isSpeakingInternal: boolean = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public isSupported(): boolean {
    return this.synth !== null;
  }

  public speak(text: string, options: TTSOptions = {}): void {
    if (!this.synth) {
      if (options.onEnd) options.onEnd();
      return;
    }

    // Cancel any ongoing speech before starting new speech
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map language code to standard speech synth locale
    const langMap: Record<string, string> = {
      en: 'en-IN',
      hi: 'hi-IN',
      hinglish: 'hi-IN',
      kn: 'kn-IN',
    };

    const targetLang = options.language ? (langMap[options.language] || options.language) : 'hi-IN';
    utterance.lang = targetLang;
    utterance.rate = options.rate || 0.95; // Slightly slower for clarity
    utterance.pitch = options.pitch || 1.0;

    // Try to pick a natural voice if available
    const voices = this.synth.getVoices();
    const matchedVoice = voices.find(v => v.lang.includes(targetLang.split('-')[0]));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => {
      this.isSpeakingInternal = true;
      if (options.onStart) options.onStart();
    };

    utterance.onend = () => {
      this.isSpeakingInternal = false;
      if (options.onEnd) options.onEnd();
    };

    utterance.onerror = (e) => {
      this.isSpeakingInternal = false;
      if (options.onError) options.onError(e);
      if (options.onEnd) options.onEnd();
    };

    this.synth.speak(utterance);
  }

  public stop(): void {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeakingInternal = false;
    }
  }

  public isSpeaking(): boolean {
    return this.isSpeakingInternal || (this.synth ? this.synth.speaking : false);
  }
}

export const ttsAdapter = new SpeechSynthesisAdapter();
