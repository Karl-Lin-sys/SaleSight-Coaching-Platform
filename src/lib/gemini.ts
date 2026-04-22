import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface TranscriptEntry {
  speaker: string;
  text: string;
  timestamp: string;
  sentiment: 'positive' | 'neutral' | 'negative';
}

export interface ChartData {
  time: string;
  engagement: number;
}

export interface CoachingCard {
  strengths: string[];
  opportunities: string[];
}

export interface AnalysisResponse {
  transcript: TranscriptEntry[];
  sentimentGraph: ChartData[];
  coachingCard: CoachingCard;
  summary: string;
}

export async function analyzeSalesCall(audioFile: File): Promise<AnalysisResponse> {
  const base64Audio = await fileToBase64(audioFile);
  
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: [
      {
        text: "Analyze this sales call. Provide a diarized transcript, an engagement graph, and a coaching card. The output must be in JSON format matching the schema described."
      },
      {
        inlineData: {
          mimeType: audioFile.type,
          data: base64Audio
        }
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          transcript: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                speaker: { type: Type.STRING, description: "Label for the speaker, e.g., 'Salesperson' or 'Prospect'" },
                text: { type: Type.STRING },
                timestamp: { type: Type.STRING, description: "Format MM:SS" },
                sentiment: { type: Type.STRING, enum: ["positive", "neutral", "negative"] }
              },
              required: ["speaker", "text", "timestamp", "sentiment"]
            }
          },
          sentimentGraph: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING, description: "Time of measurement, e.g., '00:30'" },
                engagement: { type: Type.NUMBER, description: "Engagement level from 0 to 100" }
              },
              required: ["time", "engagement"]
            }
          },
          coachingCard: {
            type: Type.OBJECT,
            properties: {
              strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 things done well" },
              opportunities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 missed opportunities" }
            },
            required: ["strengths", "opportunities"]
          },
          summary: { type: Type.STRING, description: "One sentence summary of the call outcome" }
        },
        required: ["transcript", "sentimentGraph", "coachingCard", "summary"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from AI model");
  }

  return JSON.parse(response.text);
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = error => reject(error);
  });
}
