import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, Garment, TryOnResult } from '../types';

/**
 * Safely initializes the Gemini API client.
 */
const getAI = () => {
  // Always obtain the API key from process.env.API_KEY as per guidelines.
  const apiKey = process.env.API_KEY;
  if (!apiKey || apiKey === 'undefined') {
    throw new Error("API_KEY is not configured. Please add it to your environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Analyzes a shopping URL to extract garment details using Gemini.
 */
export const analyzeGarmentUrl = async (url: string): Promise<Garment> => {
  const ai = getAI();
  
  // Removed googleSearch tool because guidelines prohibit parsing JSON from search-grounded responses
  // and require complex URL attribution in the UI. The model will analyze the URL string context.
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Analyze the following product link and extract its details: "${url}". 
    Identify the product name, price in INR, a detailed description of its material and fit, and its category.
    Suggest standard sizes (e.g., XS, S, M, L, XL) typically available for this item.
    Also, find a high-quality product image URL or a matching fashion placeholder.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          price: { type: Type.NUMBER },
          description: { type: Type.STRING },
          category: { type: Type.STRING },
          imageUrl: { type: Type.STRING },
          sizes: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          }
        },
        required: ['name', 'price', 'description', 'category', 'imageUrl', 'sizes']
      }
    }
  });

  // Accessing text as a property, not a method, as per SDK guidelines.
  const text = response.text;
  if (!text) {
    throw new Error("The AI was unable to retrieve data for this URL. Ensure it is a public product link.");
  }

  try {
    const garmentData = JSON.parse(text.trim());
    return {
      id: Math.random().toString(36).substr(2, 9),
      ...garmentData
    };
  } catch (e) {
    console.error("JSON Parse Error:", text);
    throw new Error("Failed to parse garment data. Please try another link.");
  }
};

/**
 * Recommends sizes for an outfit based on user measurements.
 */
export const getOutfitRecommendations = async (user: UserProfile, garments: Garment[]): Promise<{ sizeRecommendations: { garmentId: string; size: string }[]; confidence: number; reasoning: string }> => {
  const ai = getAI();
  const prompt = `
    Based on the following user measurements and a set of garments, recommend the best size for each item in the outfit.
    
    User Profile:
    - Height: ${user.height}cm
    - Weight: ${user.weight}kg
    - Chest/Bust: ${user.chest || 'Standard'}cm
    - Waist: ${user.waist || 'Standard'}cm
    - Hips: ${user.hips || 'Standard'}cm
    
    Outfit Items:
    ${garments.map(g => `- [ID: ${g.id}] ${g.name}: ${g.description} (Available: ${g.sizes.join(', ')})`).join('\n')}
    
    Consider standard international sizing charts (Zara/H&M standard) and how these specific items layer.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          sizeRecommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                garmentId: { type: Type.STRING },
                size: { type: Type.STRING }
              },
              required: ['garmentId', 'size']
            }
          },
          confidence: { type: Type.NUMBER },
          reasoning: { type: Type.STRING }
        },
        required: ['sizeRecommendations', 'confidence', 'reasoning']
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("Failed to generate recommendations.");
  }

  return JSON.parse(text.trim());
};

/**
 * Generates a virtual try-on visualization image.
 */
export const generateVirtualTryOn = async (userPhotoBase64: string, garments: Garment[]): Promise<string> => {
  const ai = getAI();
  const garmentDescriptions = garments.map(g => `${g.name} (${g.category})`).join(' over ');

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: userPhotoBase64.split(',')[1]
          }
        },
        {
          text: `Modify this photo to show the person wearing these garments as a single layered outfit: ${garmentDescriptions}. 
          Ensure the items are realistically draped and sized correctly to the person's body. 
          Keep the original background and pose.`
        }
      ]
    }
  });

  // Iterating through all parts to find the image part, as per Gemini 2.5/3 image generation guidelines.
  const candidates = response.candidates || [];
  if (candidates.length > 0) {
    const parts = candidates[0].content?.parts || [];
    for (const part of parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  }

  throw new Error("Model failed to return a rendered image.");
};