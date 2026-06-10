
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateMathQuestions = async (count: number = 10): Promise<Question[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate ${count} simple math questions for elementary school children (ages 7-10). 
      Include addition, subtraction, and simple multiplication. 
      Each question must have a unique ID, an expression (e.g., "15 + 7"), 
      exactly 3 options, and one correct answer.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              expression: { type: Type.STRING },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.NUMBER }
              },
              answer: { type: Type.NUMBER }
            },
            required: ["id", "expression", "options", "answer"]
          }
        }
      }
    });

    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as Question[];
  } catch (error) {
    console.error("Gemini orqali savollar yaratishda xatolik:", error);
    // Fallback static questions in case of API failure
    return [
      { id: '1', expression: '5 + 3', options: [7, 8, 9], answer: 8 },
      { id: '2', expression: '12 - 4', options: [8, 7, 6], answer: 8 },
      { id: '3', expression: '3 * 4', options: [10, 12, 14], answer: 12 },
      { id: '4', expression: '20 + 5', options: [23, 25, 30], answer: 25 },
      { id: '5', expression: '15 - 9', options: [5, 6, 7], answer: 6 }
    ];
  }
};
