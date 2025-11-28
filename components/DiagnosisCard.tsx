import React from 'react';
import { DiagnosisResult } from '../types';

interface DiagnosisCardProps {
  result: DiagnosisResult;
  onReset: () => void;
}

export const DiagnosisCard: React.FC<DiagnosisCardProps> = ({ result, onReset }) => {
  return (
    <div className="animate-[fadeIn_0.5s_ease-out] w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg border border-tcm-200 overflow-hidden">
      <div className="bg-tcm-700 text-white p-6 text-center">
        <h2 className="font-serif text-3xl mb-1">Your Diagnosis</h2>
        <div className="text-tcm-200 font-medium uppercase tracking-wide text-sm">ZenRoot TCM Analysis</div>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        {/* Pattern */}
        <div className="text-center">
          <h3 className="text-2xl font-serif text-tcm-800 font-bold mb-3">{result.pattern}</h3>
          <p className="text-gray-600 leading-relaxed italic">"{result.description}"</p>
        </div>

        <div className="h-px bg-tcm-100 w-full" />

        {/* Two Columns for Desktop */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Diet */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🍲</span>
              <h4 className="font-serif text-xl text-tcm-800 font-bold">Eating Plan</h4>
            </div>
            
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <h5 className="font-bold text-green-800 text-sm mb-2 uppercase tracking-wide">Beneficial Foods</h5>
                <ul className="list-disc list-inside space-y-1 text-green-900 text-sm">
                  {result.dietary_advice.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                <h5 className="font-bold text-red-800 text-sm mb-2 uppercase tracking-wide">Foods to Limit</h5>
                <ul className="list-disc list-inside space-y-1 text-red-900 text-sm">
                  {result.avoid_foods.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Acupoints */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">📍</span>
              <h4 className="font-serif text-xl text-tcm-800 font-bold">Acupressure</h4>
            </div>

            <div className="space-y-4">
              {result.acupoints.map((point, i) => (
                <div key={i} className="bg-tcm-50 p-4 rounded-lg border border-tcm-100">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-tcm-900">{point.name}</span>
                  </div>
                  <p className="text-xs text-tcm-600 uppercase font-semibold mb-2">{point.location}</p>
                  <p className="text-sm text-gray-700 leading-snug">{point.purpose}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 text-center">
          <button 
            onClick={onReset}
            className="px-6 py-2 bg-tcm-100 text-tcm-800 hover:bg-tcm-200 rounded-full font-medium transition-colors"
          >
            Start New Consultation
          </button>
        </div>
      </div>
    </div>
  );
};