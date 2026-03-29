import { geminiModel, parseAIJson } from "../ai/client";
import {
  type InsightsAgentResult,
  heuristicInsights,
} from "../ai/agent-types";
import type { Transaction, UserFinancialData } from "../ai/user-data";

export type { Transaction, UserFinancialData } from "../ai/user-data";

const FALLBACK_MSG =
  "Based on your spending, try saving more this month. Using basic analysis instead.";

export class InsightsAgent {
  static async analyze(data: UserFinancialData): Promise<InsightsAgentResult> {
    const base = heuristicInsights(data);
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return {
        status: "fallback",
        message: FALLBACK_MSG,
        structuredOutput: base,
      };
    }

    const prompt = `
      Analyze the following financial data for user "${data.name}":
      - Monthly Income: ${data.monthlyIncome}
      - Current Balance: ${data.currentBalance}
      - Recent Transactions: ${JSON.stringify(data.transactions.slice(0, 20))}

      OUTPUT FORMAT (STRICT JSON ONLY):
      {
        "expenseTotal": number,
        "savingsRate": string,
        "topCategory": string,
        "behavioralAnomalies": [
          { "type": string, "message": string, "severity": "LOW" | "MEDIUM" | "HIGH" }
        ],
        "weekendVsWeekdayRatio": string
      }
    `;

    try {
      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      const structured = parseAIJson(text);

      if (structured) {
        return { status: "ok", structuredOutput: structured as InsightsAgentResult["structuredOutput"] };
      }
    } catch {
      // API unavailable
    }

    return {
      status: "fallback",
      message: FALLBACK_MSG,
      structuredOutput: base,
    };
  }
}
