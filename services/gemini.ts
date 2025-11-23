import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the client
// Note: API Key is handled via process.env.API_KEY as per instructions.
// In a real production sales page, backend proxying would be preferred, 
// but for this demo architecture we use the direct SDK.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateText = async (prompt: string): Promise<string> => {
  try {
    // Attempt with the Pro model first
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 1024 }, // Enable some thinking for better reasoning
      }
    });
    return response.text || "Lo siento, no pude generar una respuesta en este momento.";
  } catch (error) {
    console.error("Error generating text with Pro model, trying Flash:", error);
    // Fallback to Flash model if Pro fails (e.g. permission issues or overload)
    try {
      const fallbackResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return fallbackResponse.text || "Lo siento, no pude generar una respuesta.";
    } catch (fallbackError) {
      throw error;
    }
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    // Changed to 'gemini-2.5-flash-image' to resolve PERMISSION_DENIED (403) errors.
    // The 'gemini-3-pro-image-preview' model often requires specific billing setup 
    // that might not be present on the key being used.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          // imageSize is not supported in 2.5-flash-image, so it is removed.
        }
      }
    });

    // Extract image from response parts
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No image data returned");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};