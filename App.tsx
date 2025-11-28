import React, { useState } from 'react';
import { VoiceIndicator } from './components/VoiceIndicator';
import { DiagnosisCard } from './components/DiagnosisCard';
import { startLiveConsultation, disconnectLiveSession } from './services/geminiService';
import { DiagnosisResult, AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [audioVolume, setAudioVolume] = useState(0);

  const handleStartConsultation = async () => {
    setDiagnosis(null);
    setAppState(AppState.DIAGNOSING);
    try {
      await startLiveConsultation(
        (result) => {
          setDiagnosis(result);
          setAppState(AppState.COMPLETED);
        },
        (vol) => {
          setAudioVolume(vol);
        }
      );
    } catch (e) {
      console.error("Failed to start session", e);
      setAppState(AppState.IDLE);
    }
  };

  const handleEndConsultation = () => {
    disconnectLiveSession();
    setAppState(AppState.IDLE);
    setAudioVolume(0);
  };

  return (
    <div className="flex flex-col h-screen bg-tcm-50 text-tcm-900 font-sans overflow-hidden">
      
      {/* Header */}
      <header className="flex-none bg-white/80 backdrop-blur-sm border-b border-tcm-200 px-6 py-4 shadow-sm z-10 absolute top-0 w-full">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-tcm-700 rounded-lg flex items-center justify-center text-white text-2xl shadow-md">
              🌿
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-tcm-900">ZenRoot TCM</h1>
              <p className="text-xs text-tcm-500 font-medium tracking-wider uppercase">Live Voice Diagnosis</p>
            </div>
          </div>
          {appState === AppState.DIAGNOSING && (
             <button 
               onClick={handleEndConsultation}
               className="text-red-500 hover:text-red-600 text-sm font-semibold px-4 py-2 bg-red-50 rounded-full transition-colors"
             >
               End Call
             </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 relative">
        
        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-tcm-100 rounded-full blur-3xl opacity-30 pointer-events-none" />

        {appState === AppState.IDLE && (
          <div className="text-center z-10 max-w-md space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif text-tcm-800 font-medium">
                Talk to Dr. Wei
              </h2>
              <p className="text-lg text-tcm-600 leading-relaxed">
                Experience a real-time voice consultation. No typing required. Describe your symptoms naturally.
              </p>
            </div>
            
            <button
              onClick={handleStartConsultation}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-200 bg-tcm-700 rounded-full hover:bg-tcm-800 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-tcm-500 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              <span className="mr-3 text-2xl">📞</span>
              Start Consultation
            </button>
            
            <p className="text-xs text-tcm-400 mt-8">
              Microphone access required. Uses Gemini Live API.
            </p>
          </div>
        )}

        {appState === AppState.DIAGNOSING && (
          <div className="flex flex-col items-center justify-center z-10 space-y-12 w-full">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-serif text-tcm-800">Consultation in Progress</h3>
              <p className="text-tcm-500">Dr. Wei is listening to your Qi...</p>
            </div>

            <div className="py-8">
              <VoiceIndicator isActive={true} volume={audioVolume} />
            </div>
            
            <div className="max-w-md text-center">
              <p className="text-sm text-tcm-400 italic">
                "Feel free to interrupt or ask questions at any time."
              </p>
            </div>
          </div>
        )}

        {appState === AppState.COMPLETED && diagnosis && (
          <div className="w-full h-full flex items-center justify-center pt-20 pb-6 overflow-y-auto">
             <DiagnosisCard result={diagnosis} onReset={() => setAppState(AppState.IDLE)} />
          </div>
        )}

      </main>
    </div>
  );
};

export default App;
