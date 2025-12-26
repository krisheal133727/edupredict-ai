
export enum PredictionStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface StudentData {
  // Demographics
  age: number;
  sex: 'M' | 'F';
  address: 'U' | 'R';
  famsize: 'LE3' | 'GT3';
  
  // Education background
  medu: number; // Mother's education (0-4)
  fedu: number; // Father's education (0-4)
  traveltime: number; // 1 to 4
  studytime: number;  // 1 to 4
  failures: number;   // 0 to 3
  
  // Support & Extra
  schoolsup: boolean;
  famsup: boolean;
  paid: boolean;
  activities: boolean;
  higher: boolean;
  internet: boolean;
  romantic: boolean;

  // Lifestyle & Social
  famrel: number;   // 1 to 5
  freetime: number; // 1 to 5
  goout: number;    // 1 to 5
  dalc: number;     // 1 to 5 (Workday alcohol)
  walc: number;     // 1 to 5 (Weekend alcohol)
  health: number;   // 1 to 5
  
  // Performance
  absences: number; // 0 to 93
  g1: number;       // 0 to 20
  g2: number;       // 0 to 20
}

export interface PredictionResult {
  finalGradePrediction: string;
  confidence: number;
  classification: 'Pass' | 'Fail';
  riskFactors: string[];
  strengths: string[];
  recommendations: string[];
  featureImpact: {
    feature: string;
    impact: number; // -1 to 1
  }[];
}

export interface PreprocessingLog {
  step: string;
  description: string;
  transformation: string;
}
