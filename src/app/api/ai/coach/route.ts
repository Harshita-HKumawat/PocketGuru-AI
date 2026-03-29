import { NextResponse } from "next/server";
import { Orchestrator } from "@/lib/agents/Orchestrator";
import { parseUserData } from "@/lib/ai/request-util";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const userData = parseUserData(body);
    const full = await Orchestrator.process(userData);
    return NextResponse.json({
      status: full.notices?.length ? "partial" : "ok",
      text: full.dailyBriefing,
      notices: full.notices,
      agentStatuses: full.agentStatuses,
    });
  } catch {
    return NextResponse.json({
      status: "fallback",
      message: "AI temporarily unavailable — using basic analysis instead.",
      text: "You're on track for the demo. Try saving a fixed amount each week — consistency beats timing.",
      notices: [],
      agentStatuses: {},
    });
  }
}
