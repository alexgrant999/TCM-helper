import { GoogleGenAI, LiveServerMessage, Modality, Type, FunctionDeclaration } from "@google/genai";
import { DiagnosisResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- Constants & Config ---
const MODEL_NAME = 'gemini-2.5-flash-native-audio-preview-09-2025';

const DIAGNOSIS_TOOL: FunctionDeclaration = {
  name: "submit_diagnosis",
  description: "Call this function when you have gathered enough information to diagnose the patient's TCM pattern. This ends the consultation.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      pattern: { type: Type.STRING, description: "The TCM Pattern Name (e.g. Liver Qi Stagnation)" },
      description: { type: Type.STRING, description: "A simple explanation of the pattern for the patient." },
      dietary_advice: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of foods to eat." },
      avoid_foods: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of foods to avoid." },
      acupoints: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            location: { type: Type.STRING },
            purpose: { type: Type.STRING }
          }
        },
        description: "3-4 recommended acupoints."
      }
    },
    required: ["pattern", "description", "dietary_advice", "acupoints"]
  }
};

const SYSTEM_INSTRUCTION = `
You are Dr. Wei, an expert Traditional Chinese Medicine practitioner.
Conduct a verbal health intake to identify the user's TCM Pattern.
1. Ask ONE short question at a time.
2. Be conversational. Listen to their symptoms (Energy, Sleep, Digestion, Temperature, Emotions).
3. Keep your responses brief (1-2 sentences) to allow for a fluid conversation.
4. Once you have a clear diagnosis (usually after 4-6 questions), use the 'submit_diagnosis' tool to provide the plan.
5. Do not output markdown or text formatting, as this is a voice conversation.
`;

// --- Audio Handling Globals ---
let audioContext: AudioContext | null = null;
let mediaStream: MediaStream | null = null;
let scriptProcessor: ScriptProcessorNode | null = null;
let sourceNode: MediaStreamAudioSourceNode | null = null;
let nextStartTime = 0;
let sessionObj: Promise<any> | null = null;

// --- Helper Functions ---

function floatTo16BitPCM(input: Float32Array): Int16Array {
  const output = new Int16Array(input.length);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    output[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
  }
  return output;
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

// --- Main Service ---

export const disconnectLiveSession = () => {
  if (sessionObj) {
    sessionObj.then(session => {
      try {
        session.close();
      } catch (e) {
        console.error("Error closing session", e);
      }
    });
    sessionObj = null;
  }
  
  if (mediaStream) {
    mediaStream.getTracks().forEach(track => track.stop());
    mediaStream = null;
  }
  if (scriptProcessor) {
    scriptProcessor.disconnect();
    scriptProcessor = null;
  }
  if (sourceNode) {
    sourceNode.disconnect();
    sourceNode = null;
  }
  if (audioContext) {
    audioContext.close();
    audioContext = null;
  }
  nextStartTime = 0;
};

export const startLiveConsultation = async (
  onDiagnosis: (result: DiagnosisResult) => void,
  onAudioActivity: (volume: number) => void
) => {
  // Reset any existing state
  disconnectLiveSession();

  // Initialize Audio Context
  audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
  
  // Start Microphone
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) {
    console.error("Microphone access denied", e);
    throw new Error("Microphone access denied");
  }

  // Connect to Gemini Live
  const sessionPromise = ai.live.connect({
    model: MODEL_NAME,
    config: {
      responseModalities: [Modality.AUDIO],
      systemInstruction: SYSTEM_INSTRUCTION,
      tools: [{ functionDeclarations: [DIAGNOSIS_TOOL] }],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Fenrir' } }
      }
    },
    callbacks: {
      onopen: () => {
        console.log("Gemini Live Session Opened");
        // Start streaming audio input
        setupAudioInput(sessionPromise, onAudioActivity);
      },
      onmessage: async (msg: LiveServerMessage) => {
        // Handle Audio Output
        const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
        if (audioData && audioContext) {
          playAudioChunk(audioData);
        }

        // Handle Tool Call (Diagnosis)
        if (msg.toolCall) {
          const call = msg.toolCall.functionCalls.find(fc => fc.name === 'submit_diagnosis');
          if (call) {
            const result = call.args as unknown as DiagnosisResult;
            
            // Send success response to model (required by protocol) before closing
            sessionPromise.then(session => {
              session.sendToolResponse({
                functionResponses: {
                  id: call.id,
                  name: call.name,
                  response: { result: "Diagnosis received successfully." }
                }
              });
            });

            // Delay slighty to let audio finish then callback
            setTimeout(() => {
              onDiagnosis(result);
              disconnectLiveSession();
            }, 1000);
          }
        }
      },
      onclose: () => {
        console.log("Gemini Live Session Closed");
      },
      onerror: (err) => {
        console.error("Gemini Live Error:", err);
      }
    }
  });

  // Store promise/session reference if needed for other ops
  sessionObj = sessionPromise;
  
  return sessionPromise;
};

function setupAudioInput(sessionPromise: Promise<any>, onVolume: (v: number) => void) {
  if (!audioContext || !mediaStream) return;

  sourceNode = audioContext.createMediaStreamSource(mediaStream);
  scriptProcessor = audioContext.createScriptProcessor(4096, 1, 1);

  scriptProcessor.onaudioprocess = (e) => {
    const inputData = e.inputBuffer.getChannelData(0);
    
    // Calculate volume for visualizer
    let sum = 0;
    for (let i = 0; i < inputData.length; i++) {
      sum += inputData[i] * inputData[i];
    }
    const rms = Math.sqrt(sum / inputData.length);
    onVolume(rms);

    // Convert to PCM 16-bit
    const pcm16 = floatTo16BitPCM(inputData);
    const base64Data = arrayBufferToBase64(pcm16.buffer);

    // Send to Gemini
    sessionPromise.then(session => {
      session.sendRealtimeInput({
        media: {
          mimeType: "audio/pcm;rate=16000",
          data: base64Data
        }
      });
    });
  };

  sourceNode.connect(scriptProcessor);
  scriptProcessor.connect(audioContext.destination);
}

async function playAudioChunk(base64Audio: string) {
  if (!audioContext) return;

  // Gemini returns 24kHz PCM usually, but let's be safe and assume the context handles resampling or we decode standard
  // The Live API returns Raw PCM. We need to construct an AudioBuffer.
  // Format: Little-endian 16-bit PCM.
  const audioData = base64ToUint8Array(base64Audio);
  const int16Data = new Int16Array(audioData.buffer);
  
  // Create buffer. 
  // NOTE: Live API output sample rate is typically 24000Hz.
  const sampleRate = 24000; 
  const audioBuffer = audioContext.createBuffer(1, int16Data.length, sampleRate);
  const channelData = audioBuffer.getChannelData(0);
  
  // Int16 to Float32
  for (let i = 0; i < int16Data.length; i++) {
    channelData[i] = int16Data[i] / 32768.0;
  }

  const source = audioContext.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(audioContext.destination);

  // Scheduler to ensure smooth playback
  const currentTime = audioContext.currentTime;
  if (nextStartTime < currentTime) {
    nextStartTime = currentTime;
  }
  
  source.start(nextStartTime);
  nextStartTime += audioBuffer.duration;
}
