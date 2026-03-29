import { NextResponse } from "next/server";
import { InsightsAgent } from "@/lib/agents/InsightsAgent";
import { RiskAgent } from "@/lib/agents/RiskAgent";
import { parseUserData } from "@/lib/ai/request-util";
import { heuristicInsights, heuristicRisk } from "@/lib/ai/agent-types";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const userData = parseUserData(body);
    const insights = await InsightsAgent.analyze(userData);
    const result = await RiskAgent.evaluate(userData, insights);
    return NextResponse.json(result);
  } catch {
    const u = parseUserData({});
    const i = heuristicInsights(u);
    return NextResponse.json({
      status: "fallback",
      message: "AI temporarily unavailable — using basic analysis instead.",
      structuredOutput: heuristicRisk(u, i),
    });
  }
}
