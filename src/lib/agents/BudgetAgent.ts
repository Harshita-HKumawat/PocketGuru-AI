import { groq, parseAIJson } from "../ai/client";
import type { UserFinancialData } from "../ai/user-data";
import type {
  BudgetAgentResult,
  InsightsAgentResult,
  RiskAgentResult,
} from "../ai/agent-types";
import { heuristicBudget } from "../ai/agent-types";

const FALLBACK_MSG =
  "AI temporarily unavailable — using a simple 50/30/20 budget plan instead.";

export class BudgetAgent {
  static async optimize(
    data: UserFinancialData,
    insights: InsightsAgentResult,
    risk: RiskAgentResult
  ): Promise<BudgetAgentResult> {
    const fallbackStruct = heuristicBudget(data);

    if (!groq || !process.env.GROQ_API_KEY) {
      return {
        status: "fallback",
        message: FALLBACK_MSG,
        structuredOutput: fallbackStruct,
      };
    }

    const prompt = `
      As a Financial Planning Agent, optimize the budget for user "${data.name}":
      - Monthly Income: ${data.monthlyIncome}
      - Insights: ${JSON.stringify(insights.structuredOutput)}
      - Risks: ${JSON.stringify(risk.structuredOutput)}

      OUTPUT FORMAT (STRICT JSON ONLY):
      {
        "autopilotMode": "STEADY_GROWTH" | "AGGRESSIVE_RECOVERY" | "CONSERVATIVE",
        "adjustedLimits": {
          "needs": number,
          "wants": number,
          "savings": number
        },
        "autonomousActionsTaken": [string]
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
          structuredOutput: structured as BudgetAgentResult["structuredOutput"],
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
