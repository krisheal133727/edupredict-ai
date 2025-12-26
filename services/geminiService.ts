
import { GoogleGenAI, Type } from "@google/genai";
import { StudentData, PredictionResult } from "../types";

export class AIError extends Error {
  constructor(public code: 'RATE_LIMIT' | 'AUTH_ERROR' | 'SAFETY_ERROR' | 'PARSING_ERROR' | 'NETWORK_ERROR' | 'UNKNOWN', message: string) {
    super(message);
    this.name = 'AIError';
  }
}

export const analyzeStudentPerformance = async (data: StudentData): Promise<PredictionResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Act as an expert Educational Data Scientist specializing in the UCI Student Performance dataset. 
    Analyze the full feature set below to predict the final grade (G3) and classify the student (Pass if G3 >= 10, else Fail).

    DEMOGRAPHICS:
    - Age: ${data.age}, Sex: ${data.sex}, Address: ${data.address}, Family Size: ${data.famsize}
    - Parental Ed: Mother ${data.medu}/4, Father ${data.fedu}/4
    
    ACADEMIC:
    - Travel: ${data.traveltime}/4, Study: ${data.studytime}/4, Failures: ${data.failures}
    - Support: School Supp: ${data.schoolsup}, Family Supp: ${data.famsup}, Paid: ${data.paid}
    - Ambition: Wants Higher Ed: ${data.higher}
    
    LIFESTYLE & SOCIAL:
    - Activities: ${data.activities}, Internet: ${data.internet}, Romantic: ${data.romantic}
    - Quality of Relationships: ${data.famrel}/5
    - Social: Free Time ${data.freetime}/5, Go Out ${data.goout}/5
    - Health & habits: Workday Alc ${data.dalc}/5, Weekend Alc ${data.walc}/5, Health ${data.health}/5
    
    PERFORMANCE TRACK:
    - Absences: ${data.absences}
    - G1: ${data.g1}/20, G2: ${data.g2}/20

    Provide classification, predicted G3 range, and detailed causal analysis.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            finalGradePrediction: { type: Type.STRING, description: "Predicted G3 score range (e.g., '14-15')" },
            confidence: { type: Type.NUMBER, description: "Confidence level between 0 and 1" },
            classification: { type: Type.STRING, description: "Pass or Fail" },
            riskFactors: { type: Type.ARRAY, items: { type: Type.STRING } },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            featureImpact: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  feature: { type: Type.STRING },
                  impact: { type: Type.NUMBER, description: "Normalized impact from -1 to 1" }
                },
                required: ["feature", "impact"]
              }
            }
          },
          required: ["finalGradePrediction", "confidence", "classification", "riskFactors", "strengths", "recommendations", "featureImpact"]
        }
      }
    });

    const text = response.text.trim();
    if (!text) throw new AIError('PARSING_ERROR', 'Empty response from AI.');
    
    try {
      return JSON.parse(text) as PredictionResult;
    } catch (parseErr) {
      throw new AIError('PARSING_ERROR', 'AI response was not valid JSON.');
    }
  } catch (error: any) {
    if (error instanceof AIError) throw error;
    const msg = error.message || "";
    if (msg.includes("429") || msg.toLowerCase().includes("quota")) {
      throw new AIError('RATE_LIMIT', 'Too many requests. Please wait.');
    } else if (msg.includes("403") || msg.includes("401")) {
      throw new AIError('AUTH_ERROR', 'API key authentication failed.');
    } else if (msg.includes("SAFETY")) {
      throw new AIError('SAFETY_ERROR', 'Request blocked by safety filters.');
    } else if (msg.includes("fetch")) {
      throw new AIError('NETWORK_ERROR', 'Network connection issue.');
    }
    throw new AIError('UNKNOWN', msg || 'Prediction failed.');
  }
};
