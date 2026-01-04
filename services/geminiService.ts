import { GoogleGenAI, Type } from "@google/genai";
import { VibeResponse } from "../types";

// Initialize the Gemini AI client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getVibeCuration = async (mood: string, activity: string): Promise<VibeResponse | null> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      You are the "Vibe Curator" for Flair Lifestyle, a trendy music and fashion brand. 
      The user is feeling "${mood}" and is planning to "${activity}".
      
      Generate a curated response containing:
      1. A catchy playlist name.
      2. A list of 3 specific songs (Artist - Title) that match this vibe.
      3. A fashion outfit description that is trendy, edgy, and includes lime green accents.
      4. A short, punchy "vibe quote" or motto for them right now.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            playlistName: { type: Type.STRING },
            songs: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            outfitDescription: { type: Type.STRING },
            vibeQuote: { type: Type.STRING },
          },
          required: ["playlistName", "songs", "outfitDescription", "vibeQuote"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) return null;
    
    return JSON.parse(jsonText) as VibeResponse;

  } catch (error) {
    console.error("Error fetching vibe curation:", error);
    return null;
  }
};
