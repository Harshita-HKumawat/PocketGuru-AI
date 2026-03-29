import type { UserFinancialData } from "@/lib/ai/user-data";

export const DEMO_USER_DATA: UserFinancialData = {
  name: "Demo",
  monthlyIncome: 50000,
  currentBalance: 25000,
  transactions: [],
};

export function parseUserData(body: unknown): UserFinancialData {
  if (!body || typeof body !== "object") return DEMO_USER_DATA;
  const b = body as { userData?: UserFinancialData };
  const u = b.userData;
  if (!u || typeof u !== "object") return DEMO_USER_DATA;
  return {
    name: String(u.name || "Demo"),
    monthlyIncome: Number(u.monthlyIncome) || 50000,
    currentBalance: Number(u.currentBalance) || 25000,
    transactions: Array.isArray(u.transactions) ? u.transactions : [],
  };
}
