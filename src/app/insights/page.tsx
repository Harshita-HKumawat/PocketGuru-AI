"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Lightbulb, AlertTriangle, TrendingUp, Sparkles, Activity, BarChart3, PieChart as PieChartIcon, ShieldCheck } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { cn } from "@/lib/utils";

const BEHAVIORAL_SEED_TRANSACTIONS = [
  { amount: -2500, category: "Dining", date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), title: "Weekend Brunch" },
  { amount: -4000, category: "Entertainment", date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), title: "Concert Tickets" },
  { amount: -500, category: "Needs", date: new Date(new Date().setDate(new Date().getDate() - 4)).toISOString(), title: "Groceries" },
  { amount: -1200, category: "Needs", date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(), title: "Rent" },
  { amount: -300, category: "Wants", date: new Date(new Date().setDate(new Date().getDate() - 6)).toISOString(), title: "Coffee" },
];

export default function InsightsPage() {
  const { user, isLoading } = useAuth();
  const [insightsData, setInsightsData] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateInsights = async () => {
    if (!user) return;
    setIsGenerating(true);
    
    const financialData = {
      name: user.name,
      monthlyIncome: user.monthlyIncome || 50000,
      currentBalance: user.currentBalance || 25000,
      transactions: BEHAVIORAL_SEED_TRANSACTIONS
    };

    try {
      const response = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userData: financialData }),
      });

      if (!response.ok) throw new Error("AI Sync Failed");
      const data = await response.json();
      setInsightsData(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading || !user) return null;

  const behavioralChartData = insightsData ? [
    { name: 'Weekdays', amount: 2000 }, // Mock baseline
    { name: 'Weekends', amount: Math.round(2000 * parseFloat(insightsData.structuredData.insights.weekendVsWeekdayRatio)) }
  ] : [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-green-500">
            Financial Intelligence
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Deep behavioral analysis powered by Multi-Agent OS</p>
        </div>
        <button 
          onClick={generateInsights}
          disabled={isGenerating}
          className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-green-500 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:opacity-90 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] disabled:opacity-50 group overflow-hidden relative"
        >
           <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
          {isGenerating ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, ease: "linear", duration: 1 }}>
              <Activity className="w-5 h-5 text-white" />
            </motion.div>
          ) : (
            <Sparkles className="w-5 h-5 relative z-10" />
          )}
          <span className="relative z-10">{isGenerating ? "Computing Patterns..." : "Run Intelligence Cycle"}</span>
        </button>
      </div>

      {!insightsData && !isGenerating && (
        <div className="flex flex-col items-center justify-center p-12 glass-card rounded-2xl border border-white/5 border-dashed bg-white/[0.02]">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
            <BrainChartIcon className="w-10 h-10 text-muted-foreground opacity-30" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Intelligence Ledger Empty</h3>
          <p className="text-muted-foreground text-center max-w-md text-sm leading-relaxed">
            Trigger the cycle to allow our Risk, Data, and Planning agents to cross-examine your transaction history for hidden emotional patterns and future liquidity threats.
          </p>
        </div>
      )}

      {insightsData && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Behavioral Comparative Analysis */}
          <div className="glass-card p-6 rounded-[2rem] border border-white/5 col-span-1 lg:col-span-2 relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-[80px] rounded-full"></div>
            <div className="flex justify-between items-center mb-8 relative z-10">
              <h3 className="text-lg font-bold text-white flex items-center gap-2"><BarChart3 className="w-5 h-5 text-orange-400"/> Spending Distribution</h3>
              <span className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-1 rounded">INSIGHTS_AGENT_V2</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1 relative z-10">
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={behavioralChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{fill: 'rgba(255,255,255,0.05)'}}
                      contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '12px' }}
                    />
                    <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                      {behavioralChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 1 ? '#f97316' : '#22c55e'} fillOpacity={0.8} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col justify-center gap-4">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5 group hover:border-orange-500/30 transition-all">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">Anomaly Detected</span>
                  <p className="text-sm font-medium text-gray-200 mt-2 leading-relaxed">
                    {insightsData.structuredData.insights.behavioralAnomalies[0]?.message || "No significant behavioral deviations found."}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                   <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                      <span className="text-xs text-muted-foreground">Weekend Ratio</span>
                      <p className="text-xl font-black text-white">{insightsData.structuredData.insights.weekendVsWeekdayRatio}x</p>
                   </div>
                   <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                      <span className="text-xs text-muted-foreground">Savings Rate</span>
                      <p className="text-xl font-black text-green-400">{insightsData.structuredData.insights.savingsRate}%</p>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Risk Alert Engine */}
          <div className={cn(
            "glass-card p-6 rounded-[2rem] border relative overflow-hidden flex flex-col",
            insightsData.structuredData.risks.severity === 'CRITICAL' ? 'border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.1)]' : 'border-green-500/20'
          )}>
             <div className="absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full bg-red-500/10"></div>
             <h3 className="text-lg font-bold text-white mb-8 flex items-center gap-2 relative z-10"><AlertTriangle className="w-5 h-5 text-red-400"/> Predictive Risk</h3>
             
             <div className="relative z-10 flex flex-col items-center text-center gap-6 py-4 flex-1">
                <div className="relative w-32 h-32 flex items-center justify-center">
                   <div className={cn("absolute inset-0 rounded-full blur-2xl opacity-20", insightsData.structuredData.risks.severity === 'CRITICAL' ? 'bg-red-500' : 'bg-green-500')}></div>
                   <div className={cn("w-full h-full rounded-full border-4 flex items-center justify-center text-3xl font-black shadow-inner", 
                     insightsData.structuredData.risks.severity === 'CRITICAL' ? 'border-red-500/40 text-red-500' : 'border-green-500/40 text-green-500')}>
                     {insightsData.structuredData.risks.daysOfLiquidity}
                   </div>
                   <div className="absolute -bottom-2 px-3 py-1 bg-black border border-white/10 rounded-full text-[10px] uppercase font-black text-white tracking-widest">Days Left</div>
                </div>
                <div>
                   <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-2">{insightsData.structuredData.risks.severity} THREAT</h4>
                   <p className="text-sm text-gray-400 leading-relaxed px-4">
                     {insightsData.structuredData.risks.activeRisks[0]?.alert || "Liquidity positions are optimal for the current cycle."}
                   </p>
                </div>
             </div>
             <div className="relative z-10 mt-auto pt-6 border-t border-white/5">
                <span className="text-[10px] font-mono text-muted-foreground uppercase opacity-80">RiskAgent Execution Trace: Success</span>
             </div>
          </div>

          {/* Autonomous Adjustments */}
          <div className="glass-card p-8 rounded-[2rem] border border-white/5 col-span-1 lg:col-span-3 relative overflow-hidden">
             <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 blur-[100px] rounded-full"></div>
             <div className="flex justify-between items-center mb-8 relative z-10">
               <h3 className="text-xl font-bold text-white flex items-center gap-2"><TrendingUp className="w-6 h-6 text-green-400"/> Autonomous Action Strategy</h3>
               <div className="px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                 <Zap className="w-3.5 h-3.5" /> Engine Mode: {insightsData.structuredData.budget.autopilotMode}
               </div>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                <div className="space-y-6">
                   <div>
                     <h4 className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-widest flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Agent Interventions</h4>
                     <div className="space-y-3">
                        {insightsData.structuredData.budget.autonomousActionsTaken.map((act: string, idx: number) => (
                          <motion.div 
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}
                            key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                          >
                            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                            <span className="text-[15px] font-medium text-gray-200">{act}</span>
                          </motion.div>
                        ))}
                     </div>
                   </div>
                </div>

                <div className="bg-black/40 rounded-3xl p-8 border border-white/5 backdrop-blur-md">
                   <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-2"><Sparkles className="w-4 h-4 text-orange-400" /> Future Wealth Trajectory</h4>
                   <div className="space-y-6">
                      <TrajectoryItem label="Year 1 Forecast" amount={insightsData.structuredData.simulation.optimalPath.year1} color="bg-orange-500" progress={40} />
                      <TrajectoryItem label="Year 5 Forecast" amount={insightsData.structuredData.simulation.optimalPath.year5} color="bg-blue-500" progress={75} />
                      <TrajectoryItem label="Year 10 Forecast" amount={insightsData.structuredData.simulation.optimalPath.year10} color="bg-green-500" progress={100} />
                   </div>
                   <p className="text-[11px] text-muted-foreground mt-8 italic text-center uppercase tracking-widest">Projections assume {insightsData.structuredData.simulation.monthlyContributionAssumed.toLocaleString()} Monthly SIP @ 12% Avg</p>
                </div>
             </div>
          </div>

          {/* AI Final Synthesis */}
          <div className="col-span-1 lg:col-span-3">
             <div className="p-6 rounded-2xl bg-gradient-to-r from-orange-500/10 to-green-500/10 border border-white/10 flex flex-col md:flex-row gap-6 items-center shadow-2xl backdrop-blur-md">
                <div className="shrink-0 w-14 h-14 rounded-full bg-gradient-to-tr from-orange-500 to-green-500 flex items-center justify-center p-[1px] shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                   <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                     <Sparkles className="w-6 h-6 text-white" />
                   </div>
                </div>
                <div className="flex-1">
                   <h4 className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-1">Executive Summary</h4>
                   <p className="text-lg text-gray-200 leading-relaxed font-bold italic tracking-tight">"{insightsData.dailyBriefing}"</p>
                </div>
             </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function TrajectoryItem({ label, amount, color, progress }: { label: string, amount: number, color: string, progress: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="text-muted-foreground font-medium">{label}</span>
        <span className="font-black text-white italic">₹{amount.toLocaleString()}</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: `${progress}%` }} 
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={cn("h-full rounded-full", color)} 
        />
      </div>
    </div>
  );
}

function Zap({ className }: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );
}

function BrainChartIcon({ className }: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z"></path>
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z"></path>
    </svg>
  );
}
