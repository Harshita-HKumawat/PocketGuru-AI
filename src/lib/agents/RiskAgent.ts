import { groq, parseAIJson } from "../ai/client";
import type { UserFinancialData } from "../ai/user-data";
import type { InsightsAgentResult, RiskAgentResult } from "../ai/agent-types";
import { heuristicRisk } from "../ai/agent-types";

const FALLBACK_MSG =
  "AI temporarily unavailable — using basic risk heuristics instead.";

export class RiskAgent {
  static async evaluate(
    data: UserFinancialData,
    insights: InsightsAgentResult
  ): Promise<RiskAgentResult> {
    const fallbackStruct = heuristicRisk(data, insights.structuredOutput);

    if (!groq || !process.env.GROQ_API_KEY) {
      return {
        status: "fallback",
        message: FALLBACK_MSG,
        structuredOutput: fallbackStruct,
      };
    }

    const prompt = `
      As a Risk Prediction Agent, evaluate the following financial data:
      User Data: ${JSON.stringify(data)}
      Insights: ${JSON.stringify(insights.structuredOutput)}

      OUTPUT FORMAT (STRICT JSON ONLY):
      {
        "severity": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
        "burnRate": number,
        "daysOfLiquidity": number,
        "activeRisks": [
          { "id": string, "alert": string, "actionRequired": boolean }
        ]
      }
    `;

    try {
      const completion = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "llama-3.3-70b-versatile",
        temperature: 0.1,
        response_format: { type: "json_object" },
      });

      const structured = parseAIJson(
        completion.choices[0]?.message?.content || "{}"
      );
      if (structured) {
        return {
          status: "ok",
          structuredOutput: structured as RiskAgentResult["structuredOutput"],
        };
      }
    } catch {
      // ignore
    }

    return {
      status: "fallback",
      message: FALLBACK_MSG,
      structuredOutput: fallbackStruct,
    };
  }
}
