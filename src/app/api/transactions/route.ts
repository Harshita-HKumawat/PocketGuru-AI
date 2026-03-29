import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import {
  createTransactionSafe,
  listTransactionsSafe,
} from "@/lib/persistence/transactions";

export async function GET() {
  try {
    const { userId } = await auth();
    const clerkId = userId ?? "guest";
    const transactions = await listTransactionsSafe(clerkId);
    return NextResponse.json(transactions);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    const clerkId = userId ?? "guest";
    const body = await req.json().catch(() => ({}));
    const { title, amount, type, category, date } = body;
    if (title == null || amount == null || !type || !category || !date) {
      return NextResponse.json(
        { error: "Missing fields", ok: false },
        { status: 400 }
      );
    }
    const transaction = await createTransactionSafe(clerkId, {
      title: String(title),
      amount: parseFloat(String(amount)),
      type: String(type),
      category: String(category),
      date: String(date),
    });
    return NextResponse.json(transaction);
  } catch {
    return NextResponse.json(
      { error: "Could not save — try again.", ok: false },
      { status: 200 }
    );
  }
}
