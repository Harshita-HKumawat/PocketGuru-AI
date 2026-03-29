"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Target, Clock, ShieldCheck, Zap, AlertTriangle, ArrowRight } from "lucide-react";

export default function SimulationPage() {
  const [currentBalance, setCurrentBalance] = useState(25000);
  const [monthlyContribution, setMonthlyContribution] = useState(5000);
  const [years, setYears] = useState(10);
  
  // Market Return Assumptions (Indian Context)
  const RATES = {
    safe: 0.07,    // PF, FD, Safe Bonds
    optimal: 0.12, // Nifty50, Broad Mutual Funds
    risky: 0.20    // Small Cap, Direct Equity
  };

  // Generate Compound Projection Data
  const chartData = useMemo(() => {
    const data = [];
    let safeBal = currentBalance;
    let optBal = currentBalance;
    let riskBal = currentBalance;

    for (let i = 0; i <= years; i++) {
      if (i === 0) {
        data.push({ year: "Now", safe: safeBal, optimal: optBal, risky: riskBal });
      } else {
        // Compound each year adding monthly contributions
        for (let m = 0; m < 12; m++) {
          safeBal = (safeBal + monthlyContribution) * (1 + RATES.safe / 12);
          optBal = (optBal + monthlyContribution) * (1 + RATES.optimal / 12);
          riskBal = (riskBal + monthlyContribution) * (1 + RATES.risky / 12);
        }
        data.push({ 
          year: `Yr ${i}`, 
          safe: Math.round(safeBal), 
          optimal: Math.round(optBal), 
          risky: Math.round(riskBal) 
        });
      }
    }
    return data;
  }, [currentBalance, monthlyContribution, years]);

  const finalSafe = chartData[chartData.length - 1].safe;
  const finalOptimal = chartData[chartData.length - 1].optimal;
  const finalRisky = chartData[chartData.length - 1].risky;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-4 border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl">
          <p className="text-white font-bold mb-3 border-b border-white/10 pb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-6 mb-1 text-sm">
              <span style={{ color: entry.color }} className="font-medium flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
                {entry.name}
              </span>
              <span className="font-bold text-white">₹{entry.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-24 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-4">
        <div>
          <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 tracking-tight">
            Future Sandbox
          </h1>
          <p className="text-muted-foreground mt-2 text-sm max-w-xl leading-relaxed">
            Run compounding simulations to visualize how subtle changes to your monthly habits exponentially affect your long-term wealth.
          </p>
        </div>
        <div className="glass px-5 py-2.5 rounded-xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)] flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-400" />
          <span className="font-bold text-white tracking-widest uppercase text-xs">AI Forecasting Engine</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls Panel */}
        <div className="lg:col-span-1 glass-card p-6 rounded-3xl border border-white/10 flex flex-col gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full"></div>
          
          <div className="relative z-10">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2 mb-6">
              <Target className="w-4 h-4 text-blue-400" /> Control Variables
            </h3>

            {/* Current Balance */}
            <div className="mb-6">
              <div className="flex justify-between items-end mb-2">
                <label className="text-xs font-medium text-muted-foreground">Initial Base</label>
                <span className="text-sm font-bold text-white">₹{currentBalance.toLocaleString()}</span>
              </div>
              <input 
                type="range" min="0" max="1000000" step="5000"
                value={currentBalance} onChange={(e) => setCurrentBalance(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
              />
            </div>

            {/* Monthly Contribution */}
            <div className="mb-6">
              <div className="flex justify-between items-end mb-2">
                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"><TrendingUp className="w-3.5 h-3.5" /> Monthly Add</label>
                <span className="text-sm font-bold text-green-400">₹{monthlyContribution.toLocaleString()}</span>
              </div>
              <input 
                type="range" min="0" max="100000" step="1000"
                value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-green-500 hover:accent-green-400 transition-all"
              />
            </div>

            {/* Time Horizon */}
            <div className="mb-8">
              <div className="flex justify-between items-end mb-2">
                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Time Horizon</label>
                <span className="text-sm font-bold text-purple-400">{years} Years</span>
              </div>
              <input 
                type="range" min="1" max="40" step="1"
                value={years} onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-all"
              />
            </div>

            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <p className="text-xs text-blue-200 font-medium leading-relaxed">
                By investing ₹{monthlyContribution.toLocaleString()}/mo, you will contribute exactly <strong>₹{(monthlyContribution * 12 * years).toLocaleString()}</strong> out of pocket over {years} years.
              </p>
            </div>
          </div>
        </div>

        {/* Chart Panel */}
        <div className="lg:col-span-3 glass-card p-6 rounded-3xl border border-white/10 relative overflow-hidden flex flex-col">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="relative z-10 flex justify-between items-center mb-8">
            <h3 className="font-bold text-white text-lg">Wealth Projection</h3>
            <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground bg-black/40 px-3 py-1.5 rounded-lg border border-white/5">
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-orange-500"></div> Low (7%)</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Optimal (12%)</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-purple-500"></div> Risky (20%)</span>
            </div>
          </div>

          <div className="flex-1 w-full min-h-[400px] relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRisky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOptimal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSafe" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="year" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} tickLine={false} axisLine={false} width={80} />
                <RechartsTooltip content={<CustomTooltip />} />
                
                <Area type="monotone" dataKey="risky" name="High Risk (20%)" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorRisky)" animationDuration={1500} />
                <Area type="monotone" dataKey="optimal" name="Market Trend (12%)" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorOptimal)" animationDuration={1500} />
                <Area type="monotone" dataKey="safe" name="Safe Bonds (7%)" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorSafe)" animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Outcome Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <OutcomeCard 
          title="The Safe Path" 
          value={finalSafe} 
          subtitle="Fixed Deposits, Government Bonds"
          icon={<ShieldCheck className="w-5 h-5 text-orange-400" />}
          color="bg-orange-500/10 border-orange-500/20"
        />
        <OutcomeCard 
          title="The Optimal Path" 
          value={finalOptimal} 
          subtitle="Diversified Nifty50 Mutual Funds"
          icon={<Zap className="w-5 h-5 text-blue-400" />}
          color="bg-blue-500/10 border-blue-500/20 glass-card shadow-[0_0_30px_rgba(59,130,246,0.1)] scale-105 z-10"
        />
        <OutcomeCard 
          title="The High-Risk Path" 
          value={finalRisky} 
          subtitle="Small Caps, Direct Equities, Crypto"
          icon={<AlertTriangle className="w-5 h-5 text-purple-400" />}
          color="bg-purple-500/10 border-purple-500/20"
        />
      </div>

    </motion.div>
  );
}

function OutcomeCard({ title, value, subtitle, icon, color }: any) {
  return (
    <div className={`p-6 rounded-3xl border flex flex-col justify-center gap-1 ${color} transition-all hover:brightness-110`}>
      <div className="flex items-center gap-2 mb-2">
        <div className="p-2 bg-black/30 rounded-lg">{icon}</div>
        <span className="font-bold text-sm tracking-wide text-white/80">{title}</span>
      </div>
      <h3 className="text-3xl font-black text-white">₹{value.toLocaleString()}</h3>
      <p className="text-xs font-medium text-muted-foreground mt-2">{subtitle}</p>
    </div>
  );
}
