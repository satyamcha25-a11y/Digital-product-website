
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

// Always initialize with apiKey in a named parameter and rely exclusively on process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getProductRecommendations = async (currentProduct: Product, allProducts: Product[]): Promise<string[]> => {
  if (!process.env.API_KEY) return [allProducts[0].id];

  try {
    const productContext = allProducts.map(p => `${p.id}: ${p.title} (${p.type})`).join(', ');
    const response = await ai.models.generateContent({
      // Using gemini-3-pro-preview for complex reasoning tasks
      model: "gemini-3-pro-preview",
      contents: `Based on the product "${currentProduct.title}" (${currentProduct.type}), which of these products would be most relevant as an upsell or recommendation? Products: [${productContext}]. Return only a JSON array of product IDs.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const recommendedIds = JSON.parse(response.text || '[]');
    return recommendedIds;
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return [];
  }
};

export const generateMarketingCopy = async (productTitle: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      // Using gemini-3-pro-preview for complex text generation
      model: "gemini-3-pro-preview",
      contents: `Write a 2-sentence high-conversion punchy sales pitch for a digital product titled "${productTitle}". Focus on the future and immediate value.`,
    });
    return response.text || "Build your future today with our premium tools.";
  } catch (error) {
    return "The ultimate toolkit for the next generation of digital builders.";
  }
};

export const generateVerificationEmail = async (userName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      // Using gemini-3-pro-preview for creative text tasks
      model: "gemini-3-pro-preview",
      contents: `Generate a short, futuristic, and welcoming email body for ${userName} who just joined FutureGen. 
      The tone should be professional and exciting. 
      End the email with a clear instruction to click the "Verify Identity" button below to activate their digital vault.
      Keep the message under 50 words.`,
    });
    return response.text || `Welcome to the future of digital assets, ${userName}. Your account is ready for activation. Please use the secure link below to verify your identity and access your dashboard.`;
  } catch (error) {
    return `Welcome to FutureGen! We're excited to have you. Please click the link below to verify your email and start your journey.`;
  }
};
