import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const messages = body.messages as { text: string }[] | undefined;
    const user = body.user as { financialGoal?: string } | undefined;

    if (!messages?.length) {
      return NextResponse.json({
        reply:
          "Tell me what you want to improve — savings, budget, or investing — and I’ll tailor tips for your demo profile.",
      });
    }

    const lastMessage = messages[messages.length - 1].text.toLowerCase();

    await new Promise((resolve) => setTimeout(resolve, 400));

    let reply =
      "I’m here for your hackathon demo — ask about saving, budgeting, or investing.";

    if (
      lastMessage.includes("save") ||
      lastMessage.includes("saving") ||
      lastMessage.includes("reduce")
    ) {
      reply = `Coach: You can tighten discretionary spend first. Small weekly saves compound — great for your ${user?.financialGoal || "goal"}.`;
    } else if (
      lastMessage.includes("overspend") ||
      lastMessage.includes("budget") ||
      lastMessage.includes("track")
    ) {
      reply =
        "Coach: Track Needs vs Wants for two weeks. If spend creeps past 70% of income, pause one subscription and re-check.";
    } else if (
      lastMessage.includes("invest") ||
      lastMessage.includes("grow")
    ) {
      reply =
        "Coach: With steady surplus, automate a fixed monthly investment so you don’t have to decide every month.";
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({
      reply:
        "AI temporarily unavailable — try a shorter message or refresh the page.",
    });
  }
}
