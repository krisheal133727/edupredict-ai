
import React from 'react';
import { PredictionResult as PredictionResultType } from '../types';
import { FeatureImpactVisualizer } from './FeatureImpactVisualizer';

interface PredictionResultProps {
  result: PredictionResultType;
}

export const PredictionResult: React.FC<PredictionResultProps> = ({ result }) => {
  const isPass = result.classification === 'Pass';

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Result Card */}
      <div className={`p-8 rounded-2xl border ${isPass ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'} shadow-sm`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${isPass ? 'bg-emerald-200 text-emerald-800' : 'bg-rose-200 text-rose-800'}`}>
              AI Classification
            </span>
            <h2 className={`text-4xl font-black mt-2 ${isPass ? 'text-emerald-900' : 'text-rose-900'}`}>
              {result.classification}
            </h2>
            <p className="text-slate-600 mt-2 font-medium">
              Predicted G3 Score: <span className="text-slate-900 font-bold">{result.finalGradePrediction}</span>
            </p>
          </div>
          <div className="flex items-center space-x-4">
             <div className="relative w-24 h-24">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    className="stroke-slate-200 fill-none"
                    strokeWidth="3"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className={`stroke-current fill-none transition-all duration-1000 ease-out ${isPass ? 'text-emerald-500' : 'text-rose-500'}`}
                    strokeWidth="3"
                    strokeDasharray={`${result.confidence * 100}, 100`}
                    strokeLinecap="round"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <text x="18" y="20.35" className="text-[7px] font-bold text-slate-800" textAnchor="middle">
                    {Math.round(result.confidence * 100)}%
                  </text>
                  <text x="18" y="24" className="text-[3px] font-medium text-slate-500" textAnchor="middle">
                    Confidence
                  </text>
                </svg>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interactive Feature Impact Visualizer */}
        <FeatureImpactVisualizer data={result.featureImpact} />

        {/* Qualitative Insights */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Strategic Insights
          </h3>
          
          <div className="space-y-4 flex-grow">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Key Strengths</h4>
              <div className="flex flex-wrap gap-2">
                {result.strengths.map((s, i) => (
                  <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full border border-indigo-100">{s}</span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Risk Factors</h4>
              <div className="flex flex-wrap gap-2">
                {result.riskFactors.map((r, i) => (
                  <span key={i} className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-medium rounded-full border border-orange-100">{r}</span>
                ))}
              </div>
            </div>

            <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="text-sm font-bold text-slate-800 mb-2">Recommended Interventions</h4>
              <ul className="space-y-2">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="text-xs text-slate-600 flex items-start">
                    <span className="w-4 h-4 mt-0.5 bg-indigo-600 text-white rounded-full flex-shrink-0 flex items-center justify-center text-[10px] mr-2">✓</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
