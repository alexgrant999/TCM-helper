export interface Acupoint {
  name: string;
  location: string;
  purpose: string;
}

export interface DiagnosisResult {
  pattern: string;
  description: string;
  dietary_advice: string[];
  avoid_foods: string[];
  acupoints: Acupoint[];
}

export enum AppState {
  IDLE = 'IDLE',
  DIAGNOSING = 'DIAGNOSING', // Live session active
  COMPLETED = 'COMPLETED',    // Diagnosis received
}

export interface LiveConnectionState {
  isConnected: boolean;
  isAudioStreaming: boolean;
  error?: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}
