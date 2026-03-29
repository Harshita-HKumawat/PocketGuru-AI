import { GoogleGenerativeAI } from "@google/generative-ai";
import Groq from "groq-sdk";

// Initialize Gemini (Reasoning & Synthesis)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
// NOTE: Model availability can vary by account/API version.
// `gemini-flash-latest` is the stable "always updated" alias.
export const geminiModel = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

// Initialize Groq (Real-time & Logic)
const groqApiKey = process.env.GROQ_API_KEY;
// Some parts of the app should still work if GROQ_API_KEY is not configured.
export const groq = groqApiKey
    ? new Groq({ apiKey: groqApiKey, dangerouslyAllowBrowser: false })
    : null;

/**
 * Utility to parse AI JSON responses safely
 * Handles common LLM output quirks like markdown code blocks
 */
export function parseAIJson(text: string) {
    try {
        const cleanJson = text.replace(/```json|```/g, "").trim();
        return JSON.parse(cleanJson);
    } catch (e) {
        console.error("Failed to parse AI JSON:", text);
        return null;
    }
}
