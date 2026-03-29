import { NextResponse } from "next/server";
import { InsightsAgent } from "@/lib/agents/InsightsAgent";
import { RiskAgent } from "@/lib/agents/RiskAgent";
import { BudgetAgent } from "@/lib/agents/BudgetAgent";
import { PredictionAgent } from "@/lib/agents/PredictionAgent";
import { parseUserData } from "@/lib/ai/request-util";
import { heuristicBudget, heuristicPrediction } from "@/lib/ai/agent-types";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const userData = parseUserData(body);
    const insights = await InsightsAgent.analyze(userData);
    const risks = await RiskAgent.evaluate(userData, insights);
    const budget = await BudgetAgent.optimize(userData, insights, risks);
    const result = await PredictionAgent.forecast(userData, budget);
    return NextResponse.json(result);
  } catch {
    const u = parseUserData({});
    const limits = heuristicBudget(u).adjustedLimits;
    const monthly = limits.savings;
    return NextResponse.json({
      status: "fallback",
      message: "AI temporarily unavailable — using basic analysis instead.",
      structuredOutput: heuristicPrediction(u, monthly),
    });
  }
}
