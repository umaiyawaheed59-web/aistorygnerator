
import { GoogleGenAI, Type } from "@google/genai";
import { StoryInput, StoryResult } from "./types";

export const generateStory = async (input: StoryInput): Promise<StoryResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Write a short story based on these inputs:
    Character Name: ${input.characterName}
    Setting: ${input.setting}
    Genre: ${input.genre}
    Theme: ${input.theme}

    Requirements:
    - Length: 200–400 words.
    - Style: Creative and engaging, age-appropriate.
    - Format: Easy to read with distinct paragraphs.
    - Ending: Must include a moral lesson or a creative twist.
    - Return a JSON object with two fields: "title" (a catchy title) and "content" (the full story text with paragraphs).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING }
          },
          required: ["title", "content"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      title: result.title || 'An Untold Tale',
      content: result.content || 'Something went wrong while weaving the story...'
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate story. Please try again.");
  }
};
