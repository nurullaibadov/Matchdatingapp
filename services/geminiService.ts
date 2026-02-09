
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateIceBreaker = async (interests: string[]): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a fun, engaging first message for a dating app based on these interests: ${interests.join(', ')}. Keep it short and charming.`,
    });
    return response.text || "Hey! How's your day going?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Hey there! I saw we had some common interests. How are you?";
  }
};

export const improveBio = async (currentBio: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Rewrite this dating app bio to be more attractive and engaging, while keeping the original meaning: "${currentBio}"`,
    });
    return response.text || currentBio;
  } catch (error) {
    return currentBio;
  }
};

export const checkCompatibility = async (userAInterests: string[], userBInterests: string[]): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User A likes: ${userAInterests.join(', ')}. User B likes: ${userBInterests.join(', ')}. In 2 sentences, explain why they might get along well. Start with something positive.`,
    });
    return response.text || "You both have great interests that could lead to amazing conversations!";
  } catch (error) {
    return "Your shared interests make you a great match!";
  }
};

export const getWingmanAdvice = async (userQuery: string, chatContext?: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the ultimate dating wingman. Help the user with their dating question: "${userQuery}". ${chatContext ? `Here is the current chat for context: ${chatContext}` : ''} Provide actionable, witty, and charming advice.`,
    });
    return response.text || "Be yourself, be bold, and keep the conversation flowing!";
  } catch (error) {
    return "Just keep being amazing. Confidence is key!";
  }
};
