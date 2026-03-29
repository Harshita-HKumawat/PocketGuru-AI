import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createGoalSafe, listGoalsSafe } from "@/lib/persistence/goals";

export async function GET() {
  try {
    const { userId } = await auth();
    const clerkId = userId ?? "guest";
    const goals = await listGoalsSafe(clerkId);
    return NextResponse.json(goals);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    const clerkId = userId ?? "guest";
    const body = await req.json().catch(() => ({}));
    const { title, targetAmount, deadline } = body;
    if (title == null || targetAmount == null) {
      return NextResponse.json(
        { error: "Missing fields", ok: false },
        { status: 400 }
      );
    }
    const goal = await createGoalSafe(clerkId, {
      title: String(title),
      targetAmount: parseFloat(String(targetAmount)),
      deadline: deadline ? String(deadline) : null,
    });
    return NextResponse.json(goal);
  } catch {
    return NextResponse.json(
      { error: "Could not save goal — demo fallback.", ok: false },
      { status: 200 }
    );
  }
}
