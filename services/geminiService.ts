import { GoogleGenAI, Type } from "@google/genai";
import { Theme } from '../types';

// Initialize Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface ImageAnalysis {
  count: number;
  people: {
    gender: string;
  }[];
}

export const analyzeGroupStructure = async (base64Image: string): Promise<ImageAnalysis | null> => {
  try {
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: "Analyze this image. Count the exact number of people and determine the gender of each person. Return the data in JSON format.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            count: { type: Type.INTEGER },
            people: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  gender: { type: Type.STRING, description: "Male or Female" },
                },
              },
            },
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as ImageAnalysis;
    }
    return null;
  } catch (error) {
    console.warn("Analysis failed, proceeding without explicit structure:", error);
    return null;
  }
};

export const generateTransformedImage = async (base64Image: string, theme: Theme, analysis: ImageAnalysis | null): Promise<string | null> => {
  try {
    // 1. Clean the base64 string (remove data URL prefix if present)
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    // 2. Prepare the prompt with analysis data if available
    let structurePrompt = "Maintain the number of people from the original photo.";
    if (analysis && analysis.count > 0) {
      const genders = analysis.people.map(p => p.gender).join(", ");
      structurePrompt = `The image contains ${analysis.count} people (${genders}). Create exactly ${analysis.count} characters. Ensure the bodies and clothing match these genders (${genders}) respectively.`;
    }

    const fullPrompt = `${theme.prompt} ${structurePrompt} IMPORTANT: Generate a wide-angle full-body shot. Every person must be visible from the top of their head to the soles of their feet. Do not crop the legs or feet. Ensure the output is 8K resolution, super realistic, with well-defined skin textures and facial features. Integrate the faces from the source image seamlessly. High fidelity.`;

    // 3. Call the API
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg', 
            },
          },
          {
            text: fullPrompt,
          },
        ],
      },
    });

    // 4. Extract the image
    if (response.candidates && response.candidates[0] && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/jpeg;base64,${part.inlineData.data}`;
        }
      }
    }
    
    console.error("No image data found in response");
    return null;

  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};