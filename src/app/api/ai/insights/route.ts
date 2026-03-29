import { NextResponse } from "next/server";
import { InsightsAgent } from "@/lib/agents/InsightsAgent";
import { parseUserData } from "@/lib/ai/request-util";
import { heuristicInsights } from "@/lib/ai/agent-types";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const userData = parseUserData(body);
    const result = await InsightsAgent.analyze(userData);
    return NextResponse.json(result);
  } catch {
    const u = parseUserData({});
    return NextResponse.json({
      status: "fallback",
      message: "AI temporarily unavailable — using basic analysis instead.",
      structuredOutput: heuristicInsights(u),
    });
  }
}
