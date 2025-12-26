
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { StudentForm } from './components/StudentForm';
import { PredictionResult } from './components/PredictionResult';
import { PreprocessingVisualizer } from './components/PreprocessingVisualizer';
import { StudentData, PredictionResult as PredictionResultType, PredictionStatus, PreprocessingLog } from './types';
import { DEFAULT_STUDENT } from './constants';
import { analyzeStudentPerformance, AIError } from './services/geminiService';

const App: React.FC = () => {
  const [studentData, setStudentData] = useState<StudentData>(DEFAULT_STUDENT);
  const [prediction, setPrediction] = useState<PredictionResultType | null>(null);
  const [status, setStatus] = useState<PredictionStatus>(PredictionStatus.IDLE);
  const [errorDetails, setErrorDetails] = useState<{ message: string; type: string; suggestion: string } | null>(null);

  const handleDataChange = (newData: Partial<StudentData>) => {
    setStudentData(prev => ({ ...prev, ...newData }));
  };

  const getPreprocessingLogs = (): PreprocessingLog[] => [
    {
      step: "Categorical Encoding",
      description: "Mapping binary and ordinal features to integers.",
      transformation: `sex_m = ${studentData.sex === 'M' ? 1 : 0}; romantic_rel = ${studentData.romantic ? 1 : 0}`
    },
    {
      step: "One-Hot Vectorization",
      description: "Exploding nominal features into multi-dimensional vectors.",
      transformation: `address_type = [${studentData.address === 'U' ? 1 : 0}, ${studentData.address === 'R' ? 1 : 0}]`
    },
    {
      step: "Feature Normalization",
      description: "Min-Max scaling for continuous and social scale variables.",
      transformation: `alc_index = (Dalc(${studentData.dalc}) + Walc(${studentData.walc})) / 10 = ${((studentData.dalc + studentData.walc) / 10).toFixed(2)}`
    },
    {
      step: "Dimension Alignment",
      description: "Padding feature set to match model expected input tensor size.",
      transformation: `shape_input = [1, 24]`
    }
  ];

  const handleSubmit = async () => {
    setStatus(PredictionStatus.LOADING);
    setErrorDetails(null);
    try {
      const result = await analyzeStudentPerformance(studentData);
      setPrediction(result);
      setStatus(PredictionStatus.SUCCESS);
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } catch (err: any) {
      let type = "System Error";
      let suggestion = "Please try again later.";
      let message = err.message || "Something went wrong.";

      if (err instanceof AIError) {
        type = err.code.replace('_', ' ');
        switch (err.code) {
          case 'RATE_LIMIT':
            suggestion = "You've reached the AI quota limit. Wait 60 seconds and try again.";
            break;
          case 'AUTH_ERROR':
            suggestion = "The API key seems to be invalid or expired. Check your environment settings.";
            break;
          case 'SAFETY_ERROR':
            suggestion = "Gemini's safety filters blocked this profile. Ensure input values are within normal ranges.";
            break;
          case 'PARSING_ERROR':
            suggestion = "The model produced an unreadable format. Retrying may solve the issue.";
            break;
          case 'NETWORK_ERROR':
            suggestion = "Check your internet connection and verify if the service is up.";
            break;
        }
      }

      setErrorDetails({ message, type, suggestion });
      setStatus(PredictionStatus.ERROR);
    }
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-8">
          <StudentForm 
            data={studentData} 
            onChange={handleDataChange} 
            onSubmit={handleSubmit} 
            loading={status === PredictionStatus.LOADING}
          />
          
          <PreprocessingVisualizer logs={getPreprocessingLogs()} />
        </div>

        <div className="lg:col-span-7">
          {status === PredictionStatus.IDLE && (
            <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-16 text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800">Advanced Analytics Hub</h3>
              <p className="text-slate-500 mt-2 max-w-xs">All 24 dataset features are now active. Configure the profile on the left to see the high-fidelity prediction model in action.</p>
            </div>
          )}

          {status === PredictionStatus.LOADING && (
            <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-indigo-600">AI</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mt-8">Deep Data Synthesis</h3>
              <p className="text-slate-500 mt-2">Running classification over all 24 socio-academic parameters...</p>
            </div>
          )}

          {status === PredictionStatus.ERROR && errorDetails && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 shadow-sm">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex-shrink-0 flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-rose-900 flex items-center">
                    Prediction Failed
                    <span className="ml-2 text-[10px] px-2 py-0.5 bg-rose-200 text-rose-800 rounded uppercase tracking-tighter">{errorDetails.type}</span>
                  </h3>
                  <p className="text-rose-700 mt-1 font-medium">{errorDetails.message}</p>
                  <div className="mt-4 p-3 bg-white border border-rose-100 rounded-lg">
                    <p className="text-xs text-slate-600"><strong className="text-rose-800">Remedy:</strong> {errorDetails.suggestion}</p>
                  </div>
                  <button 
                    onClick={handleSubmit}
                    className="mt-6 w-full sm:w-auto px-8 py-2.5 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 shadow-md shadow-rose-200 transition-all active:scale-95"
                  >
                    Retry Analysis
                  </button>
                </div>
              </div>
            </div>
          )}

          {status === PredictionStatus.SUCCESS && prediction && (
            <PredictionResult result={prediction} />
          )}

          <div className="mt-8 bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
            <h4 className="text-sm font-bold text-indigo-900 mb-2">High-Fidelity Model</h4>
            <p className="text-xs text-indigo-700 leading-relaxed">
              By including socio-economic factors like <strong>Parental Education</strong>, <strong>Travel Time</strong>, and <strong>Social Habits</strong>, 
              we can provide a much more nuanced prediction that goes beyond just looking at previous grades.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
