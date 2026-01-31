
import { GoogleGenAI, Type } from "@google/genai";
import { Quote, Niche } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchRandomQuote(niche: Niche): Promise<Quote> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a single, profound, or highly relevant quote in the '${niche}' category. 
               Include the author and an approximate year or time period when it was said. 
               Provide a very brief 1-sentence context about why it was said or what it means.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: "The quote text itself." },
          author: { type: Type.STRING, description: "Who said the quote." },
          year: { type: Type.STRING, description: "The year or era (e.g., 'c. 1890', '4th Century BC')." },
          context: { type: Type.STRING, description: "A brief context of the quote." },
          niche: { type: Type.STRING, description: "The category of the quote." },
        },
        required: ["text", "author", "year", "context", "niche"],
      },
    },
  });

  try {
    const quote = JSON.parse(response.text || "{}");
    return quote as Quote;
  } catch (error) {
    console.error("Failed to parse quote:", error);
    throw new Error("Could not generate a quote. Please try again.");
  }
}
