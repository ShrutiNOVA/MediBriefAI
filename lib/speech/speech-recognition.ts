export type MicState = 'idle' | 'listening' | 'processing' | 'speaking' | 'paused' | 'error';

export interface SpeechRecognitionCallbacks {
  onResult: (transcript: string, isFinal: boolean) => void;
  onError: (errorMessage: string) => void;
  onStateChange: (state: MicState) => void;
  onVolumeChange?: (volume: number) => void;
}

export class SpeechRecognitionAdapter {
  private recognition: any = null;
  private isListening: boolean = false;
  private currentState: MicState = 'idle';
  private callbacks: SpeechRecognitionCallbacks | null = null;
  private audioContext: AudioContext | null = null;
  private mediaStream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private animFrameId: number | null = null;
  private currentLanguage: string = 'hi-IN';

  constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.setupEventListeners();
      }
    }
  }

  public isSupported(): boolean {
    return this.recognition !== null;
  }

  public setCallbacks(callbacks: SpeechRecognitionCallbacks): void {
    this.callbacks = callbacks;
  }

  public setLanguage(lang: string): void {
    const langMap: Record<string, string> = {
      en: 'en-IN',
      hi: 'hi-IN',
      hinglish: 'hi-IN',
      kn: 'kn-IN',
    };
    this.currentLanguage = langMap[lang] || 'hi-IN';
    if (this.recognition) {
      this.recognition.lang = this.currentLanguage;
    }
  }

  private updateState(newState: MicState) {
    this.currentState = newState;
    if (this.callbacks) {
      this.callbacks.onStateChange(newState);
    }
  }

  private setupEventListeners() {
    if (!this.recognition) return;

    this.recognition.onstart = () => {
      this.isListening = true;
      this.updateState('listening');
      this.startAudioVisualizer();
    };

    this.recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      if (this.callbacks) {
        if (finalTranscript) {
          this.callbacks.onResult(finalTranscript.trim(), true);
        } else if (interimTranscript) {
          this.callbacks.onResult(interimTranscript.trim(), false);
        }
      }
    };

    this.recognition.onerror = (event: any) => {
      console.warn('Speech recognition error:', event.error);
      if (event.error === 'no-speech') {
        // Soft error, ignore
        return;
      }
      this.stopAudioVisualizer();
      this.isListening = false;
      this.updateState('error');
      if (this.callbacks) {
        this.callbacks.onError(`Speech recognition error: ${event.error}`);
      }
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.stopAudioVisualizer();
      if (this.currentState === 'listening') {
        this.updateState('idle');
      }
    };
  }

  public start(): void {
    if (!this.recognition) {
      if (this.callbacks) {
        this.callbacks.onError('Speech recognition is not supported in this browser.');
      }
      return;
    }

    try {
      this.recognition.lang = this.currentLanguage;
      this.recognition.start();
    } catch (err: any) {
      // If already running
      if (err.name === 'InvalidStateError') {
        this.recognition.stop();
        setTimeout(() => {
          this.recognition.start();
        }, 150);
      }
    }
  }

  public stop(): void {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
      this.stopAudioVisualizer();
      this.updateState('idle');
    }
  }

  public pauseForTTS(): void {
    if (this.isListening) {
      this.stop();
    }
    this.updateState('speaking');
  }

  public resumeAfterTTS(): void {
    if (this.currentState === 'speaking') {
      this.updateState('idle');
      // Gentle delayed auto-resume if user wants continuous listening
    }
  }

  private async startAudioVisualizer() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;

      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });

      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = this.audioContext.createMediaStreamSource(this.mediaStream);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 64;
      source.connect(this.analyser);

      const bufferLength = this.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const draw = () => {
        if (!this.analyser) return;
        this.analyser.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;
        const normalizedVolume = Math.min(1, average / 128);

        if (this.callbacks && this.callbacks.onVolumeChange) {
          this.callbacks.onVolumeChange(normalizedVolume);
        }

        this.animFrameId = requestAnimationFrame(draw);
      };

      draw();
    } catch (e) {
      console.warn('Could not initialize audio visualizer stream:', e);
    }
  }

  private stopAudioVisualizer() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
    if (this.callbacks && this.callbacks.onVolumeChange) {
      this.callbacks.onVolumeChange(0);
    }
  }
}

export const speechRecognitionAdapter = new SpeechRecognitionAdapter();
