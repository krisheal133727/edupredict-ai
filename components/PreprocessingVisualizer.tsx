
import React from 'react';
import { PreprocessingLog } from '../types';

interface PreprocessingVisualizerProps {
  logs: PreprocessingLog[];
}

export const PreprocessingVisualizer: React.FC<PreprocessingVisualizerProps> = ({ logs }) => {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
          <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
        </svg>
      </div>

      <h2 className="text-lg font-semibold mb-6 flex items-center">
        <span className="w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">2</span>
        Data Preprocessing Pipeline
      </h2>

      <div className="space-y-6">
        {logs.map((log, index) => (
          <div key={index} className="flex group">
            <div className="flex flex-col items-center mr-4">
              <div className="w-4 h-4 rounded-full bg-indigo-500 border-4 border-indigo-900 z-10"></div>
              {index !== logs.length - 1 && <div className="w-0.5 h-full bg-indigo-900 -mt-1"></div>}
            </div>
            <div className="pb-6">
              <h3 className="text-sm font-bold text-indigo-400 group-hover:text-indigo-300 transition-colors uppercase tracking-wider">{log.step}</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm">{log.description}</p>
              <div className="mt-3 bg-slate-800 rounded-lg p-3 font-mono text-[10px] text-indigo-200 border border-slate-700">
                <span className="text-slate-500 mr-2">$</span>
                {log.transformation}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
