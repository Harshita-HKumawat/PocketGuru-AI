import { prisma } from "@/lib/prisma";
import { getSupabase } from "@/lib/supabase/client";
import { hackathonMemory } from "@/lib/hackathon-memory";

export async function listTransactionsSafe(clerkId: string) {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("pg_transactions")
      .select("*")
      .eq("clerk_id", clerkId)
      .order("date", { ascending: false });
    if (!error && data != null) {
      return data.map((r: Record<string, unknown>) => ({
        id: r.id,
        userId: String(r.clerk_id ?? ""),
        title: r.title,
        amount: r.amount,
        type: r.type,
        category: r.category,
        date: new Date(r.date as string),
        createdAt: r.created_at ? new Date(r.created_at as string) : new Date(),
      }));
    }
  }

  try {
    const rows = await prisma.transaction.findMany({
      where: { user: { clerkId } },
      orderBy: { date: "desc" },
    });
    return rows;
  } catch {
    return hackathonMemory.listTransactions(clerkId).map((t) => ({
      id: t.id,
      userId: clerkId,
      title: t.title,
      amount: t.amount,
      type: t.type,
      category: t.category,
      date: new Date(t.date),
      createdAt: new Date(),
    }));
  }
}

export async function createTransactionSafe(
  clerkId: string,
  body: {
    title: string;
    amount: number;
    type: string;
    category: string;
    date: string;
  }
) {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("pg_transactions")
      .insert({
        clerk_id: clerkId,
        title: body.title,
        amount: body.amount,
        type: body.type,
        category: body.category,
        date: body.date,
      })
      .select("*")
      .single();
    if (!error && data) {
      const r = data as Record<string, unknown>;
      return {
        id: r.id,
        userId: clerkId,
        title: r.title,
        amount: r.amount,
        type: r.type,
        category: r.category,
        date: new Date(r.date as string),
        createdAt: r.created_at ? new Date(r.created_at as string) : new Date(),
      };
    }
  }

  try {
    const user = await prisma.user.upsert({
      where: { clerkId },
      update: {},
      create: { clerkId, name: "Demo User" },
    });
    const row = await prisma.transaction.create({
      data: {
        userId: user.id,
        title: body.title,
        amount: body.amount,
        type: body.type,
        category: body.category,
        date: new Date(body.date),
      },
    });
    return row;
  } catch {
    const m = hackathonMemory.addTransaction(clerkId, {
      title: body.title,
      amount: body.amount,
      type: body.type,
      category: body.category,
      date: body.date,
    });
    return {
      id: m.id,
      userId: clerkId,
      title: m.title,
      amount: m.amount,
      type: m.type,
      category: m.category,
      date: new Date(m.date),
      createdAt: new Date(),
    };
  }
}
