import { geminiModel, parseAIJson } from "../ai/client";
import type { UserFinancialData } from "../ai/user-data";
import type { BudgetAgentResult, PredictionAgentResult } from "../ai/agent-types";
import { heuristicPrediction } from "../ai/agent-types";

const FALLBACK_MSG =
  "Projection AI offline — showing math-based wealth paths instead.";

export class PredictionAgent {
  static async forecast(
    data: UserFinancialData,
    budget: BudgetAgentResult
  ): Promise<PredictionAgentResult> {
    const monthlySavings =
      budget.structuredOutput?.adjustedLimits?.savings ||
      data.monthlyIncome * 0.2;

    const base = heuristicPrediction(data, monthlySavings);
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return {
        status: "fallback",
        message: FALLBACK_MSG,
        structuredOutput: base,
      };
    }

    const prompt = `
      As a Financial Projection Agent, simulate 3 wealth trajectories for "${data.name}":
      - Current Balance: ${data.currentBalance}
      - Monthly Savings Target: ${monthlySavings}
      - Income Model: ${data.monthlyIncome}

      SCENARIOS: Safe 7% CAGR, Optimal 12% CAGR, Risky 20% CAGR.

      OUTPUT FORMAT (STRICT JSON ONLY):
      {
      "monthlyContributionAssumed": number,
      "safePath": { "year1": number, "year5": number, "year10": number },
      "optimalPath": { "year1": number, "year5": number, "year10": number },
      "riskyPath": { "year1": number, "year5": number, "year10": number }
      }
    `;

    try {
      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      const structured = parseAIJson(text);

      if (structured) {
        return {
          status: "ok",
          structuredOutput:
            structured as PredictionAgentResult["structuredOutput"],
        };
      }
    } catch {
      // ignore
    }

    return {
      status: "fallback",
      message: FALLBACK_MSG,
      structuredOutput: base,
    };
  }
}
