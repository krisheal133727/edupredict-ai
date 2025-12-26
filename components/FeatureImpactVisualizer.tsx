
import React, { useState } from 'react';
import { FEATURE_DESCRIPTIONS } from '../constants';

interface FeatureImpact {
  feature: string;
  impact: number;
}

interface FeatureImpactVisualizerProps {
  data: FeatureImpact[];
}

export const FeatureImpactVisualizer: React.FC<FeatureImpactVisualizerProps> = ({ data }) => {
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  // Sort by absolute impact magnitude to show most significant features first
  const sortedData = [...data].sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800 flex items-center">
          <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Impact Explorer
        </h3>
        <div className="flex space-x-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-rose-500 mr-1"></span> Negative</span>
          <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-500 mr-1"></span> Positive</span>
        </div>
      </div>

      <div className="space-y-3 overflow-y-auto pr-2 max-h-[600px] custom-scrollbar flex-grow">
        {sortedData.map((item) => {
          const isPositive = item.impact >= 0;
          const absoluteImpact = Math.abs(item.impact);
          const isHovered = hoveredFeature === item.feature;

          return (
            <div 
              key={item.feature}
              onMouseEnter={() => setHoveredFeature(item.feature)}
              onMouseLeave={() => setHoveredFeature(null)}
              className={`relative group cursor-help transition-all duration-200 rounded-lg p-2 ${
                isHovered ? 'bg-slate-50 ring-1 ring-slate-200' : 'hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-bold transition-colors ${isHovered ? 'text-indigo-600' : 'text-slate-600'}`}>
                  {item.feature.toUpperCase()}
                </span>
                <span className={`text-[10px] font-mono font-bold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {isPositive ? '+' : ''}{item.impact.toFixed(2)}
                </span>
              </div>
              
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden relative">
                {/* Center marker */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 z-10"></div>
                
                {/* Progress bar */}
                <div 
                  className={`absolute top-0 bottom-0 transition-all duration-700 ease-out rounded-full ${
                    isPositive ? 'left-1/2 bg-emerald-500' : 'right-1/2 bg-rose-500'
                  }`}
                  style={{ width: `${absoluteImpact * 50}%` }}
                ></div>
              </div>

              {/* Tooltip Overlay */}
              {isHovered && (
                <div className="absolute left-0 right-0 -top-12 z-20 animate-in fade-in zoom-in-95 duration-200 pointer-events-none">
                  <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs flex flex-col items-center">
                    <p className="font-bold text-indigo-300 mb-1 text-center">{FEATURE_DESCRIPTIONS[item.feature.toLowerCase()] || item.feature}</p>
                    <p className="opacity-80">Significance: {Math.round(absoluteImpact * 100)}%</p>
                    <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-slate-900"></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 text-[10px] text-slate-400 text-center italic">
        Scroll to see all 24 factors influencing the prediction.
      </div>
    </div>
  );
};
