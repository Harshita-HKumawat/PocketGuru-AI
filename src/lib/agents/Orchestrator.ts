import { InsightsAgent } from "./InsightsAgent";
import type { UserFinancialData } from "../ai/user-data";
import { RiskAgent } from "./RiskAgent";
import { BudgetAgent } from "./BudgetAgent";
import { PredictionAgent } from "./PredictionAgent";
import { CoachAgent } from "./CoachAgent";

export class Orchestrator {
  static async process(userData: UserFinancialData) {
    const insights = await InsightsAgent.analyze(userData);
    const risks = await RiskAgent.evaluate(userData, insights);
    const budget = await BudgetAgent.optimize(userData, insights, risks);
    const simulation = await PredictionAgent.forecast(userData, budget);
    const coach = await CoachAgent.generateMessage(insights, risks, budget);

    const notices: string[] = [];
    if (insights.status === "fallback" && insights.message)
      notices.push(insights.message);
    if (risks.status === "fallback" && risks.message)
      notices.push(risks.message);
    if (budget.status === "fallback" && budget.message)
      notices.push(budget.message);
    if (simulation.status === "fallback" && simulation.message)
      notices.push(simulation.message);
    if (coach.status === "fallback" && coach.message)
      notices.push(coach.message);

    return {
      timestamp: new Date().toISOString(),
      structuredData: {
        insights: insights.structuredOutput,
        risks: risks.structuredOutput,
        budget: budget.structuredOutput,
        simulation: simulation.structuredOutput,
      },
      dailyBriefing: coach.text,
      agentStatuses: {
        insights: insights.status,
        risk: risks.status,
        budget: budget.status,
        predict: simulation.status,
        coach: coach.status,
      },
      notices,
    };
  }
}
