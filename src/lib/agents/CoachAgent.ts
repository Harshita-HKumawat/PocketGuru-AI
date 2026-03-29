import { geminiModel } from "../ai/client";
import type {
  BudgetAgentResult,
  InsightsAgentResult,
  RiskAgentResult,
} from "../ai/agent-types";

const FALLBACK =
  "You're on track for the demo. Based on your spending, try saving more this month — even small automated transfers compound fast.";

export class CoachAgent {
  static async generateMessage(
    insights: InsightsAgentResult,
    risk: RiskAgentResult,
    budget: BudgetAgentResult
  ): Promise<{
    status: "ok" | "fallback";
    message?: string;
    text: string;
  }> {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return {
        status: "fallback",
        message: "AI temporarily unavailable — using a canned coach line.",
        text: FALLBACK,
      };
    }

    const prompt = `
      You are the PocketGuru AI Coach. Synthesize into exactly 3 short sentences:
      Insights: ${JSON.stringify(insights.structuredOutput)}
      Risks: ${JSON.stringify(risk.structuredOutput)}
      Budget Plan: ${JSON.stringify(budget.structuredOutput)}
      Tone: professional, concise, actionable.
    `;

    try {
      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text().trim();
      if (text) return { status: "ok", text };
    } catch {
      // ignore
    }

    return {
      status: "fallback",
      message: "AI temporarily unavailable — using a canned coach line.",
      text: FALLBACK,
    };
  }
}
