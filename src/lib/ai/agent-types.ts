import type { UserFinancialData } from "@/lib/ai/user-data";

export type AgentStatus = "ok" | "fallback";

export type InsightsPayload = {
  expenseTotal: number;
  savingsRate: string;
  topCategory: string;
  behavioralAnomalies: Array<{
    type: string;
    message: string;
    severity: "LOW" | "MEDIUM" | "HIGH";
  }>;
  weekendVsWeekdayRatio: string;
};

export type InsightsAgentResult = {
  status: AgentStatus;
  message?: string;
  structuredOutput: InsightsPayload;
};

export type RiskAgentResult = {
  status: AgentStatus;
  message?: string;
  structuredOutput: {
    severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    burnRate: number;
    daysOfLiquidity: number;
    activeRisks: Array<{
      id: string;
      alert: string;
      actionRequired: boolean;
    }>;
  };
};

export type BudgetAgentResult = {
  status: AgentStatus;
  message?: string;
  structuredOutput: {
    autopilotMode: "STEADY_GROWTH" | "AGGRESSIVE_RECOVERY" | "CONSERVATIVE";
    adjustedLimits: { needs: number; wants: number; savings: number };
    autonomousActionsTaken: string[];
  };
};

export type PredictionAgentResult = {
  status: AgentStatus;
  message?: string;
  structuredOutput: {
    monthlyContributionAssumed: number;
    safePath: { year1: number; year5: number; year10: number };
    optimalPath: { year1: number; year5: number; year10: number };
    riskyPath: { year1: number; year5: number; year10: number };
  };
};

export type CoachAgentResult = {
  status: AgentStatus;
  message?: string;
  text: string;
};

export function sumExpenses(data: UserFinancialData): number {
  return data.transactions
    .filter((t) => t.amount < 0)
    .reduce((s, t) => s + Math.abs(t.amount), 0);
}

export function heuristicInsights(data: UserFinancialData): InsightsPayload {
  const expenseTotal = sumExpenses(data);
  const income = data.monthlyIncome || 1;
  const savingsRate = `${Math.max(0, Math.min(100, Math.round((1 - expenseTotal / income) * 100)))}%`;
  const anomalies =
    expenseTotal > income * 0.9
      ? [
          {
            type: "Burn",
            message: "Spending is running high vs income — try trimming discretionary expenses this month.",
            severity: "MEDIUM" as const,
          },
        ]
      : [];
  return {
    expenseTotal,
    savingsRate,
    topCategory: "Mixed",
    behavioralAnomalies: anomalies,
    weekendVsWeekdayRatio: "1.15",
  };
}

export function heuristicRisk(
  data: UserFinancialData,
  insights: InsightsPayload
): RiskAgentResult["structuredOutput"] {
  const burn = Math.max(0, insights.expenseTotal / Math.max(1, 30));
  const days =
    burn > 0 ? Math.min(365, Math.floor(data.currentBalance / burn)) : 365;
  return {
    severity: days < 60 ? "HIGH" : "LOW",
    burnRate: Math.round(burn),
    daysOfLiquidity: days,
    activeRisks:
      days < 90
        ? [
            {
              id: "liquidity",
              alert: "Liquidity runway is shortening — prioritize emergency buffer.",
              actionRequired: true,
            },
          ]
        : [],
  };
}

export function heuristicBudget(data: UserFinancialData): BudgetAgentResult["structuredOutput"] {
  const m = data.monthlyIncome || 50000;
  return {
    autopilotMode: "STEADY_GROWTH",
    adjustedLimits: {
      needs: Math.round(m * 0.5),
      wants: Math.round(m * 0.3),
      savings: Math.round(m * 0.2),
    },
    autonomousActionsTaken: ["Using 50/30/20 baseline for demo."],
  };
}

function compoundPath(
  balance: number,
  monthly: number,
  years: number,
  annualRate: number
): number {
  let b = balance;
  const mRate = annualRate / 12;
  const months = years * 12;
  for (let i = 0; i < months; i++) {
    b = b * (1 + mRate) + monthly;
  }
  return Math.round(b);
}

export function heuristicPrediction(
  data: UserFinancialData,
  monthlySavings: number
): PredictionAgentResult["structuredOutput"] {
  const b = data.currentBalance || 0;
  const m = monthlySavings || data.monthlyIncome * 0.2;
  return {
    monthlyContributionAssumed: m,
    safePath: {
      year1: compoundPath(b, m, 1, 0.07),
      year5: compoundPath(b, m, 5, 0.07),
      year10: compoundPath(b, m, 10, 0.07),
    },
    optimalPath: {
      year1: compoundPath(b, m, 1, 0.12),
      year5: compoundPath(b, m, 5, 0.12),
      year10: compoundPath(b, m, 10, 0.12),
    },
    riskyPath: {
      year1: compoundPath(b, m, 1, 0.2),
      year5: compoundPath(b, m, 5, 0.2),
      year10: compoundPath(b, m, 10, 0.2),
    },
  };
}
