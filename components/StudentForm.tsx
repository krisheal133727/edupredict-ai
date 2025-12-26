
import React, { useState } from 'react';
import { StudentData } from '../types';

interface StudentFormProps {
  data: StudentData;
  onChange: (newData: Partial<StudentData>) => void;
  onSubmit: () => void;
  loading: boolean;
}

type TabType = 'demographics' | 'education' | 'lifestyle' | 'performance';

export const StudentForm: React.FC<StudentFormProps> = ({ data, onChange, onSubmit, loading }) => {
  const [activeTab, setActiveTab] = useState<TabType>('demographics');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : (isNaN(Number(value)) ? value : Number(value));
    onChange({ [name]: finalValue });
  };

  const renderSlider = (label: string, name: keyof StudentData, min: number, max: number, minLabel?: string, maxLabel?: string) => (
    <div className="mb-4">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{label}</label>
      <input
        type="range"
        name={name}
        min={min}
        max={max}
        value={data[name] as number}
        onChange={handleInputChange}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
      />
      <div className="flex justify-between text-[10px] text-slate-400 mt-1">
        <span>{minLabel || min}</span>
        <span>{maxLabel || max}</span>
      </div>
    </div>
  );

  const renderSelect = (label: string, name: keyof StudentData, options: { value: string; label: string }[]) => (
    <div className="mb-4">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{label}</label>
      <select
        name={name}
        value={data[name] as string | number}
        onChange={handleInputChange}
        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
      >
        {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
    </div>
  );

  const renderCheckbox = (label: string, name: keyof StudentData) => (
    <label className="flex items-center space-x-3 cursor-pointer group p-2 hover:bg-slate-50 rounded-lg transition-colors">
      <input
        type="checkbox"
        name={name}
        checked={data[name] as boolean}
        onChange={handleInputChange}
        className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
      />
      <span className="text-sm font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">{label}</span>
    </label>
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center">
          <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
          Student Intelligence Profile
        </h2>
      </div>

      <div className="flex border-b border-slate-100 overflow-x-auto no-scrollbar">
        {[
          { id: 'demographics', label: 'Identity' },
          { id: 'education', label: 'Academic' },
          { id: 'lifestyle', label: 'Life' },
          { id: 'performance', label: 'Grades' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`px-6 py-3 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all border-b-2 ${
              activeTab === tab.id 
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/30' 
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6 min-h-[380px]">
        {activeTab === 'demographics' && (
          <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-left-4 duration-300">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Age</label>
              <input type="number" name="age" min="15" max="22" value={data.age} onChange={handleInputChange} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm" />
            </div>
            {renderSelect('Sex', 'sex', [{ value: 'F', label: 'Female' }, { value: 'M', label: 'Male' }])}
            {renderSelect('Address', 'address', [{ value: 'U', label: 'Urban' }, { value: 'R', label: 'Rural' }])}
            {renderSelect('Family Size', 'famsize', [{ value: 'LE3', label: '<= 3' }, { value: 'GT3', label: '> 3' }])}
            {renderSlider('Mother Ed', 'medu', 0, 4, 'None', 'Higher')}
            {renderSlider('Father Ed', 'fedu', 0, 4, 'None', 'Higher')}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-left-4 duration-300">
            <div className="grid grid-cols-2 gap-4">
              {renderSlider('Travel Time', 'traveltime', 1, 4, '<15m', '>1h')}
              {renderSlider('Study Time', 'studytime', 1, 4, '<2h', '>10h')}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Failures</label>
                <input type="number" name="failures" min="0" max="3" value={data.failures} onChange={handleInputChange} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm" />
              </div>
              <div className="space-y-1">
                {renderCheckbox('School Support', 'schoolsup')}
                {renderCheckbox('Family Support', 'famsup')}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {renderCheckbox('Paid Classes', 'paid')}
              {renderCheckbox('Higher Ed Goal', 'higher')}
            </div>
          </div>
        )}

        {activeTab === 'lifestyle' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
            <div className="grid grid-cols-2 gap-x-6">
              {renderSlider('Family Rel', 'famrel', 1, 5, 'Bad', 'Excl')}
              {renderSlider('Free Time', 'freetime', 1, 5, 'Low', 'High')}
              {renderSlider('Socializing', 'goout', 1, 5, 'Rare', 'Freq')}
              {renderSlider('Health', 'health', 1, 5, 'Poor', 'Good')}
            </div>
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              {renderSlider('Workday Alc', 'dalc', 1, 5, 'Min', 'Max')}
              {renderSlider('Weekend Alc', 'walc', 1, 5, 'Min', 'Max')}
            </div>
            <div className="flex space-x-4">
              {renderCheckbox('Romantic', 'romantic')}
              {renderCheckbox('Extracurricular', 'activities')}
              {renderCheckbox('Internet', 'internet')}
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Absences (0-93)</label>
              <input type="number" name="absences" min="0" max="93" value={data.absences} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-lg font-bold text-indigo-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">G1 Grade (0-20)</label>
                <input type="number" name="g1" min="0" max="20" value={data.g1} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">G2 Grade (0-20)</label>
                <input type="number" name="g2" min="0" max="20" value={data.g2} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
              <p className="text-[10px] text-amber-800 leading-tight">
                <strong>Data Science Tip:</strong> Grades are the highest correlated features in the UCI dataset. Ensure G1 and G2 are accurate for the best prediction.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-50 border-t border-slate-100">
        <button
          onClick={onSubmit}
          disabled={loading}
          className={`w-full py-4 px-6 rounded-2xl font-black text-sm uppercase tracking-widest text-white shadow-xl transition-all transform active:scale-[0.98] ${
            loading 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200'
          }`}
        >
          {loading ? 'Synthesizing Patterns...' : 'Run Global Prediction'}
        </button>
      </div>
    </div>
  );
};
