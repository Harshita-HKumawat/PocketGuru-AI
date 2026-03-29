import { prisma } from "@/lib/prisma";
import { getSupabase } from "@/lib/supabase/client";
import { hackathonMemory } from "@/lib/hackathon-memory";

export async function listGoalsSafe(clerkId: string) {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("pg_goals")
      .select("*")
      .eq("clerk_id", clerkId)
      .order("created_at", { ascending: false });
    if (!error && data != null) {
      return data.map((r: Record<string, unknown>) => ({
        id: r.id,
        userId: String(r.clerk_id ?? ""),
        title: r.title,
        targetAmount: r.target_amount,
        currentAmount: r.current_amount ?? 0,
        deadline: r.deadline ? new Date(r.deadline as string) : null,
        createdAt: new Date(r.created_at as string),
      }));
    }
  }

  try {
    return await prisma.goal.findMany({
      where: { user: { clerkId } },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    return hackathonMemory.listGoals(clerkId).map((g) => ({
      id: g.id,
      userId: clerkId,
      title: g.title,
      targetAmount: g.targetAmount,
      currentAmount: g.currentAmount,
      deadline: g.deadline ? new Date(g.deadline) : null,
      createdAt: new Date(g.createdAt),
    }));
  }
}

export async function createGoalSafe(
  clerkId: string,
  body: { title: string; targetAmount: number; deadline: string | null }
) {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("pg_goals")
      .insert({
        clerk_id: clerkId,
        title: body.title,
        target_amount: body.targetAmount,
        current_amount: 0,
        deadline: body.deadline,
      })
      .select("*")
      .single();
    if (!error && data) {
      const r = data as Record<string, unknown>;
      return {
        id: r.id,
        userId: clerkId,
        title: r.title,
        targetAmount: r.target_amount,
        currentAmount: r.current_amount ?? 0,
        deadline: r.deadline ? new Date(r.deadline as string) : null,
        createdAt: new Date(r.created_at as string),
      };
    }
  }

  try {
    const user = await prisma.user.upsert({
      where: { clerkId },
      update: {},
      create: { clerkId, name: "Demo User" },
    });
    return await prisma.goal.create({
      data: {
        userId: user.id,
        title: body.title,
        targetAmount: body.targetAmount,
        deadline: body.deadline ? new Date(body.deadline) : null,
      },
    });
  } catch {
    const m = hackathonMemory.addGoal(clerkId, body);
    return {
      id: m.id,
      userId: clerkId,
      title: m.title,
      targetAmount: m.targetAmount,
      currentAmount: m.currentAmount,
      deadline: m.deadline ? new Date(m.deadline) : null,
      createdAt: new Date(m.createdAt),
    };
  }
}
