"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Wallet, ShieldCheck, Activity, Target, MessageSquare, BookOpen, Plus, TrendingUp, Sparkles, AlertTriangle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

// Keep existing chart data
const data = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Feb', income: 3000, expense: 1398 },
  { name: 'Mar', income: 5000, expense: 4800 },
  { name: 'Apr', income: 4780, expense: 3908 },
  { name: 'May', income: 6890, expense: 4800 },
  { name: 'Jun', income: 5390, expense: 3800 },
  { name: 'Jul', income: 7490, expense: 4300 },
];

const expenseData = [
  { name: 'Food & Dining', value: 35 },
  { name: 'Housing', value: 40 },
  { name: 'Transportation', value: 15 },
  { name: 'Entertainment', value: 10 },
];

const EXPENSE_COLORS = ['#f97316', '#22c55e', '#3b82f6', '#8b5cf6'];

const mockTransactions = [
  { id: 1, title: 'Netflix Subscription', amount: -649, date: 'Today, 10:00 AM' },
  { id: 2, title: 'Salary Credited', amount: 50000, date: 'Yesterday' },
  { id: 3, title: 'Grocery Store', amount: -3200, date: '2 days ago' },
];

// Rich structured mock feed to trigger the advanced Behavioral Agents
const BEHAVIORAL_SEED_TRANSACTIONS = [
  { amount: -2500, category: "Dining", date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), title: "Weekend Brunch" },
  { amount: -4000, category: "Entertainment", date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), title: "Concert Tickets" },
  { amount: -500, category: "Needs", date: new Date(new Date().setDate(new Date().getDate() - 4)).toISOString(), title: "Groceries" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
};

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  
  // Real-time Engine States
  const [engineOutput, setEngineOutput] = useState<any>(null);
  const [isSynthesizing, setIsSynthesizing] = useState(true);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/onboarding");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!user) return;
    const ac = new AbortController();

    const runAgents = async () => {
      setIsSynthesizing(true);

      let liveTransactions = BEHAVIORAL_SEED_TRANSACTIONS;
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("pocketguru_tx");
        if (saved) liveTransactions = JSON.parse(saved);
      }

      const financialData = {
        name: user.name,
        monthlyIncome: user.monthlyIncome || 50000,
        currentBalance: user.currentBalance || 25000,
        transactions: liveTransactions,
      };

      try {
        const response = await fetch("/api/ai/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userData: financialData }),
          signal: ac.signal,
        });

        if (!response.ok) throw new Error("AI Sync Failed");
        const result = await response.json();
        if (ac.signal.aborted) return;

        setEngineOutput(result);

        let i = 0;
        setTypedText("");
        const textToType =
          result.dailyBriefing ||
          "All systems optimal. Your financial health score is stable.";

        const typeInterval = setInterval(() => {
          if (ac.signal.aborted) {
            clearInterval(typeInterval);
            return;
          }
          setTypedText((prev) => prev + textToType.charAt(i));
          i++;
          if (i >= textToType.length) clearInterval(typeInterval);
        }, 30);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        console.error("Dashboard AI Error:", err);
        setEngineOutput({
          dailyBriefing:
            "AI temporarily unavailable — showing cached layout. Try again in a moment.",
          structuredData: {
            insights: { behavioralAnomalies: [] },
            risks: { activeRisks: [] },
          },
          notices: ["Using basic analysis instead."],
        });
      } finally {
        if (!ac.signal.aborted) setIsSynthesizing(false);
      }
    };

    runAgents();
    return () => ac.abort();
  }, [user]);

  if (isLoading || !user) return null;

  const healthScore = 84;
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (healthScore / 100) * circumference;

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 pb-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-green-500">
            Welcome back, {user.name}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Your AI Financial OS is actively monitoring your accounts.</p>
        </div>
      </div>


      {/* 🚀 LIVE DAILY AI BRIEFING PANEL (NEW) */}
      <motion.div variants={itemVariants} className="w-full glass-card p-1 rounded-[32px] bg-gradient-to-r from-orange-500/20 via-yellow-500/20 to-green-500/20 mb-8 relative group overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(249,115,22,0.05)]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-orange-500/20 blur-[100px] rounded-full"></div>
        
        <div className="bg-background/80 backdrop-blur-2xl rounded-[30px] p-6 lg:p-8 flex flex-col lg:flex-row gap-8 relative z-10 w-full h-full">
          {/* AI Coach Typewriter */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-green-500 flex items-center justify-center p-[1px]">
                <div className="w-full h-full bg-black/60 rounded-full flex items-center justify-center backdrop-blur-md">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">Morning Intelligence Briefing</h3>
                <span className="text-xs font-mono text-muted-foreground">AGENTS_SYNC: ONLINE</span>
              </div>
            </div>
            
            <div className="min-h-[100px] bg-white/5 border border-white/5 rounded-2xl p-6 shadow-inner relative">
              {isSynthesizing && !engineOutput ? (
                <div className="flex flex-col gap-3">
                  <div className="h-4 w-3/4 bg-white/10 rounded-full animate-pulse"></div>
                  <div className="h-4 w-full bg-white/10 rounded-full animate-pulse"></div>
                  <div className="h-4 w-2/3 bg-white/10 rounded-full animate-pulse"></div>
                </div>
              ) : (
                <p className="text-[17px] text-gray-200 leading-relaxed font-medium">
                  {typedText}
                  <span className="w-2 h-4 bg-orange-500 animate-pulse ml-1 inline-block -mb-1"></span>
                </p>
              )}
            </div>
          </div>

          {/* Autonomous Proactive Alerts */}
          <div className="w-full lg:w-96 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Autonomous Discoveries</h4>
            
            {isSynthesizing && !engineOutput ? (
               <div className="w-full h-32 bg-white/5 rounded-xl animate-pulse"></div>
            ) : engineOutput && (
              <>
                {/* Behavioral Alert Map */}
                {(engineOutput.structuredData?.insights?.behavioralAnomalies ?? []).map((anom: { message: string }, idx: number) => (
                  <div key={idx} className="flex items-start gap-3 bg-orange-500/10 border border-orange-500/30 p-4 rounded-xl">
                    <Activity className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-1 block">Behavioral Pattern</span>
                      <p className="text-sm font-medium text-white">{anom.message}</p>
                    </div>
                  </div>
                ))}
                
                {/* Risk Alert Map */}
                {(engineOutput.structuredData?.risks?.activeRisks ?? []).map((risk: { alert: string; actionRequired: boolean }, idx: number) => (
                  <div key={`r-${idx}`} className={`flex items-start gap-3 p-4 rounded-xl border ${risk.actionRequired ? 'bg-red-500/10 border-red-500/30' : 'bg-yellow-500/10 border-yellow-500/30'}`}>
                    <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${risk.actionRequired ? 'text-red-400' : 'text-yellow-400'}`} />
                    <div>
                      <span className={`text-xs font-bold uppercase tracking-wider mb-1 block ${risk.actionRequired ? 'text-red-400' : 'text-yellow-400'}`}>System Prediction</span>
                      <p className="text-sm font-medium text-white">{risk.alert}</p>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Plus, label: "Add Transaction", href: "/transactions", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
          { icon: Target, label: "Set Goal", href: "/goals", color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
          { icon: Activity, label: "Run Simulation", href: "/simulation", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" }, // Updated to point to new Future engine
          { icon: BookOpen, label: "Learn", href: "/learn", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
        ].map((action, i) => (
          <Link href={action.href} key={i}>
            <div className={`glass-card p-4 rounded-2xl border ${action.border} hover:bg-white/5 transition-all flex items-center gap-3 group cursor-pointer`}>
              <div className={`w-10 h-10 rounded-xl ${action.bg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                <action.icon className={`w-5 h-5 ${action.color}`} />
              </div>
              <span className="font-semibold text-sm text-white">{action.label}</span>
            </div>
          </Link>
        ))}
      </motion.div>

      {/* Preserved Original Stats & Ring Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Balance */}
        <motion.div variants={itemVariants} className="glass-card p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
            <Wallet className="w-16 h-16 text-green-500" />
          </div>
          <div className="relative z-10 flex flex-col gap-4">
            <span className="text-sm font-medium text-muted-foreground">Current Balance</span>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-white">₹{user.currentBalance?.toLocaleString() || '45,231'}</span>
              <span className="text-sm text-success font-medium flex items-center mb-1">
                <ArrowUpRight className="w-4 h-4 mr-0.5" /> +12%
              </span>
            </div>
          </div>
        </motion.div>

        {/* Monthly Income */}
        <motion.div variants={itemVariants} className="glass pl-6 pr-4 py-6 rounded-2xl relative overflow-hidden group border border-white/5">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-medium text-muted-foreground">Monthly Income</span>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-white">₹{user.monthlyIncome?.toLocaleString() || '7,490'}</span>
            </div>
          </div>
        </motion.div>

        {/* Health Score Ring */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-6 rounded-2xl relative overflow-hidden group border border-orange-500/20 flex flex-row items-center justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full"></div>
          
          <div className="relative z-10 flex flex-col gap-2">
            <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Activity className="w-4 h-4 text-orange-400" /> Financial Health Score
            </span>
            <h3 className="text-2xl font-bold text-white max-w-[200px]">You're doing great! Keep it up.</h3>
            
            <div className="flex gap-4 mt-2">
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Savings Rate</span>
                <span className="text-sm font-bold text-green-400">22%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Expense Ratio</span>
                <span className="text-sm font-bold text-orange-400">65%</span>
              </div>
            </div>
          </div>

          <div className="relative flex-shrink-0 z-10 mr-4">
            <svg className="w-28 h-28 transform -rotate-90">
              <circle cx="56" cy="56" r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/10" />
              <motion.circle
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                cx="56" cy="56" r={radius} stroke="url(#gradient)" strokeWidth="8" fill="transparent" strokeDasharray={circumference} strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white drop-shadow-md">{healthScore}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Main Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-6 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-white">Income vs Expenses</h3>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm text-white focus:outline-none focus:border-orange-500/50">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(10,10,10,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(10px)' }} itemStyle={{ color: '#fff' }} />
                <Area type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Expense Breakdown */}
        <motion.div variants={itemVariants} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col items-center">
            <h3 className="font-semibold text-white w-full text-left mb-2">Expense Breakdown</h3>
            <div className="h-48 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={expenseData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value" stroke="none">
                    {expenseData.map((entry, index) => <Cell key={`cell-${index}`} fill={EXPENSE_COLORS[index % EXPENSE_COLORS.length]} />)}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(10,10,10,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} itemStyle={{ color: '#fff' }} formatter={(value: any) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full grid grid-cols-2 gap-2 mt-2">
              {expenseData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: EXPENSE_COLORS[index % EXPENSE_COLORS.length] }}></div>
                  {entry.name}
                </div>
              ))}
            </div>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div variants={itemVariants} className="glass-card p-6 rounded-2xl border border-white/5 mt-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-white">Recent Transactions</h3>
          <Link href="/transactions" className="text-sm text-orange-400 hover:text-orange-300 transition-colors">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockTransactions.map((tx) => (
            <div key={tx.id} className="flex justify-between items-center p-4 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer border border-white/5 hover:border-white/10 glass">
              <div className="flex flex-col gap-1">
                <span className="font-medium text-white group-hover:text-orange-300 transition-colors">{tx.title}</span>
                <span className="text-xs text-muted-foreground">{tx.date}</span>
              </div>
              <span className={`font-bold ${tx.amount > 0 ? 'text-green-500' : 'text-white'}`}>
                {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

    </motion.div>
  );
}
