
import { GoogleGenAI, Type } from "@google/genai";
import { Gender, Language, Mode, AnalysisResult, FashionStyle } from "../types";

// Always create a fresh instance before each call to pick up the latest injected API key
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFashionImage = async (
  base64Image: string,
  gender: Gender,
  language: Language,
  mode: Mode
): Promise<AnalysisResult> => {
  const ai = getAI();
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    You are Stylek AI, an expert fashion consultant and designer.
    Current Language: ${language}.
    Target Gender: ${gender}.
    App Mode: ${mode}.
    
    If Language is Arabic, speak in "Egyptian Arabic" (العامية المصرية) mixed with English fashion terms.
    If Mode is "Designer Mode", provide technical design specs.
    If Mode is "Stylist Mode", focus on outfit coordination.
    Response MUST be valid JSON.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: `Analyze this for a ${gender} in ${mode}. Provide tips and technical notes.` }
      ]
    },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          imageAnalysis: { type: Type.STRING },
          styleSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          outfitComponents: {
            type: Type.OBJECT,
            properties: {
              clothing: { type: Type.ARRAY, items: { type: Type.STRING } },
              footwear: { type: Type.STRING },
              accessories: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["clothing", "footwear", "accessories"]
          },
          colorPalette: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { hex: { type: Type.STRING }, name: { type: Type.STRING } }
            }
          },
          designNotes: { type: Type.STRING }
        },
        required: ["imageAnalysis", "styleSuggestions", "outfitComponents", "colorPalette"]
      }
    }
  });

  return JSON.parse(response.text) as AnalysisResult;
};

export const generateFashionDesign = async (
  sourceBase64: string,
  targetStyle: FashionStyle,
  gender: Gender,
  refinementPrompt?: string
): Promise<string> => {
  const ai = getAI();
  const model = 'gemini-2.5-flash-image';
  
  let prompt = `You are a fashion stylist. The uploaded image contains the MANDATORY PRIMARY ITEM. 
  DO NOT REPLACE THIS ITEM. Keep its core design, color, and texture exactly as seen.
  Your task is to STYLE A FULL OUTFIT AROUND THIS ITEM to make it fit a ${targetStyle} look for a ${gender}.
  If the style is Formal but the item is a casual shirt, style it with a blazer, formal trousers, and leather shoes while KEEPING the shirt visible.
  If the style is Streetwear, style it with oversized elements and sneakers while KEEPING the original item.
  The output must be a high-quality fashion editorial photograph.`;
  
  if (refinementPrompt) {
    prompt = `CORRECTION REQUEST: The user is unhappy with the previous design. 
    MANDATORY RULE: You MUST keep the original item from the first image provided. 
    INSTRUCTION: "${refinementPrompt}". 
    Apply this change specifically to the rest of the outfit or the way the item is worn (e.g., tucked in, layered), but DO NOT delete or change the fundamental look of the original uploaded piece.
    Target: ${targetStyle} for a ${gender}.`;
  }

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { data: sourceBase64, mimeType: 'image/jpeg' } },
        { text: prompt }
      ]
    },
    config: { imageConfig: { aspectRatio: "3:4" } }
  });

  const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
  if (!imagePart || !imagePart.inlineData) throw new Error("Generation failed");

  return `data:image/png;base64,${imagePart.inlineData.data}`;
};
