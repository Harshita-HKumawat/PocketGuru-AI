import { NextResponse } from "next/server";
import { InsightsAgent } from "@/lib/agents/InsightsAgent";
import { RiskAgent } from "@/lib/agents/RiskAgent";
import { BudgetAgent } from "@/lib/agents/BudgetAgent";
import { parseUserData } from "@/lib/ai/request-util";
import { heuristicBudget } from "@/lib/ai/agent-types";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const userData = parseUserData(body);
    const insights = await InsightsAgent.analyze(userData);
    const risks = await RiskAgent.evaluate(userData, insights);
    const result = await BudgetAgent.optimize(userData, insights, risks);
    return NextResponse.json(result);
  } catch {
    const u = parseUserData({});
    return NextResponse.json({
      status: "fallback",
      message: "AI temporarily unavailable — using basic analysis instead.",
      structuredOutput: heuristicBudget(u),
    });
  }
}
