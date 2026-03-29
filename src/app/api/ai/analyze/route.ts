import { NextResponse } from "next/server";
import { Orchestrator } from "@/lib/agents/Orchestrator";
import { parseUserData } from "@/lib/ai/request-util";
import {
  getAnalyzeCache,
  setAnalyzeCache,
  stableUserDataKey,
} from "@/lib/ai/analyze-cache";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const userData = parseUserData(body);
    const key = stableUserDataKey(userData);
    const cached = getAnalyzeCache(key);
    if (cached) {
      return NextResponse.json({
        ...(cached as object),
        cached: true,
      });
    }

    const results = await Orchestrator.process(userData);
    setAnalyzeCache(key, results);
    return NextResponse.json({ ...results, cached: false });
  } catch {
    const userData = parseUserData({});
    try {
      const results = await Orchestrator.process(userData);
      return NextResponse.json({
        ...results,
        notices: [
          ...(results.notices || []),
          "Recovered using safe defaults — demo mode.",
        ],
      });
    } catch {
      return NextResponse.json({
        timestamp: new Date().toISOString(),
        structuredData: {
          insights: {
            expenseTotal: 0,
            savingsRate: "20%",
            topCategory: "General",
            behavioralAnomalies: [],
            weekendVsWeekdayRatio: "1",
          },
          risks: {
            severity: "LOW",
            burnRate: 0,
            daysOfLiquidity: 365,
            activeRisks: [],
          },
          budget: {
            autopilotMode: "STEADY_GROWTH",
            adjustedLimits: { needs: 25000, wants: 15000, savings: 10000 },
            autonomousActionsTaken: ["Demo fallback active."],
          },
          simulation: {
            monthlyContributionAssumed: 10000,
            safePath: { year1: 0, year5: 0, year10: 0 },
            optimalPath: { year1: 0, year5: 0, year10: 0 },
            riskyPath: { year1: 0, year5: 0, year10: 0 },
          },
        },
        dailyBriefing:
          "AI engine paused — you're still in demo mode. Add a transaction to explore the app.",
        agentStatuses: {},
        notices: ["Using offline demo bundle."],
      });
    }
  }
}
