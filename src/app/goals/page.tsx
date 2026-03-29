"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Target, Plane, TrendingUp, ShieldAlert, Plus, Bot, Zap, AlertCircle, History, XCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const INITIAL_GOALS = [
  { 
    id: 1, 
    title: "Emergency Fund", 
    target: 100000, 
    current: 40000, 
    deadline: "Dec 2026", 
    icon: ShieldAlert, 
    color: "text-blue-500", 
    bg: "bg-blue-500",
    actions: [
      { date: "Yesterday", text: "AI moved ₹2,400 from 'Dining' surplus to this goal.", type: "SUCCESS" },
      { date: "3 days ago", text: "Calculated 12% drift; adjusted monthly SIP by +₹1,200.", type: "INFO" }
    ]
  },
  { 
    id: 2, 
    title: "Europe Trip", 
    target: 200000, 
    current: 150000, 
    deadline: "Jun 2026", 
    icon: Plane, 
    color: "text-orange-500", 
    bg: "bg-orange-500",
    actions: [
      { date: "This Week", text: "Caution: Weekend flight prices increased; recalibrating target.", type: "WARNING" }
    ]
  },
  { 
    id: 3, 
    title: "Stock Investment", 
    target: 50000, 
    current: 15000, 
    deadline: "Ongoing", 
    icon: TrendingUp, 
    color: "text-green-500", 
    bg: "bg-green-500",
    actions: [
      { date: "Today", text: "Auto-investing ₹5,000 based on dividend yield optimization.", type: "SUCCESS" }
    ]
  },
];

export default function GoalsPage() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const [goals, setGoals] = useState<any[]>([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  
  const [newTitle, setNewTitle] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [newDeadline, setNewDeadline] = useState("");

  const [autopilotState, setAutopilotState] = useState<Record<string, boolean>>({});
  const [showHistory, setShowHistory] = useState<string | null>(null);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const response = await fetch("/api/goals");
        if (response.ok) {
          const data = await response.json();
          const finalGoals = data.length > 0 ? data : INITIAL_GOALS.map(g => ({ ...g, id: g.id.toString() }));
          setGoals(finalGoals);
          
          const initialStates: Record<string, boolean> = {};
          finalGoals.forEach((g: any) => {
            initialStates[g.id.toString()] = true;
          });
          setAutopilotState(initialStates);
        }
      } catch (error) {
        console.error("Failed to fetch goals:", error);
        setGoals(INITIAL_GOALS.map(g => ({ ...g, id: g.id.toString() })));
      } finally {
        setIsInitialLoad(false);
      }
    };
    fetchGoals();
  }, []);
  
  const toggleAutopilot = (id: string) => {
    setAutopilotState(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddGoal = async () => {
    if (!newTitle || !newTarget) return;

    try {
      const response = await fetch("/api/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          targetAmount: parseFloat(newTarget),
          deadline: newDeadline || null
        }),
      });

      if (response.ok) {
        const savedGoal = await response.json();
        const goalWithMeta = { ...savedGoal, id: savedGoal.id.toString(), actions: [] };
        setGoals([goalWithMeta, ...goals]);
        setAutopilotState(prev => ({ ...prev, [goalWithMeta.id]: true }));
        setIsAdding(false);
        setNewTitle("");
        setNewTarget("");
      }
    } catch (error) {
      console.error("Failed to save goal:", error);
    }
  };

  if (isAuthLoading || !user) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-24"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-green-500 tracking-tight">
            Goal Autopilot
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Autonomous agents optimize your contributions in real-time.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-green-500 text-white px-6 py-3 rounded-2xl text-sm font-bold transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:scale-105 active:scale-95"
        >
          {isAdding ? <XCircle className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {isAdding ? "Cancel Entry" : "Create New Target"}
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-12"
          >
            <div className="glass-card p-10 rounded-[2.5rem] border border-orange-500/20 bg-orange-500/[0.02] relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Goal Name</label>
                  <input 
                    type="text" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., Dream House" 
                    className="w-full h-14 px-5 rounded-2xl bg-white/5 border border-white/10 focus:border-orange-500/50 focus:outline-none font-bold text-lg text-white transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Target Amount (INR)</label>
                  <input 
                    type="number" 
                    value={newTarget}
                    onChange={(e) => setNewTarget(e.target.value)}
                    placeholder="500000" 
                    className="w-full h-14 px-5 rounded-2xl bg-white/5 border border-white/10 focus:border-orange-500/50 focus:outline-none font-bold text-lg text-white transition-all" 
                  />
                </div>
                <button 
                  onClick={handleAddGoal}
                  disabled={!newTitle || !newTarget}
                  className="w-full h-14 bg-white text-black font-black uppercase tracking-widest rounded-2xl hover:bg-orange-50 transition-all disabled:opacity-50"
                >
                  Deploy Autopilot
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {goals.map((goal, idx) => {
          const goalId = goal.id.toString();
          const currentAmount = goal.current || goal.currentAmount || 0;
          const targetAmount = goal.target || goal.targetAmount || 1;
          const progress = Math.round((currentAmount / targetAmount) * 100);
          const isAutopilotOn = autopilotState[goalId];
          const GoalIcon = goal.icon || Target;
          const actions = goal.actions || [];
          
          return (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              key={goalId} 
              className={cn(
                "glass-card p-8 rounded-[2.5rem] border relative overflow-hidden group transition-all",
                isAutopilotOn 
                  ? "border-green-500/30 bg-green-500/[0.02] shadow-[0_0_40px_rgba(34,197,94,0.05)]" 
                  : "border-white/5 hover:border-white/10"
              )}
            >
              {/* Decorative Glow */}
              <div className={cn(
                "absolute -right-20 -top-20 w-64 h-64 blur-[100px] rounded-full transition-opacity z-0",
                isAutopilotOn ? "bg-green-500/10" : "bg-white/5 opacity-0 group-hover:opacity-100"
              )}></div>
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="flex items-center gap-5">
                  <div className={cn(
                    "w-16 h-16 rounded-[1.5rem] flex items-center justify-center border transition-all shadow-2xl",
                    isAutopilotOn ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/40' : 'bg-white/5 border-white/10'
                  )}>
                    <GoalIcon className={cn("w-8 h-8", isAutopilotOn ? 'text-green-400' : 'text-muted-foreground')} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-tight">{goal.title}</h3>
                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground mt-1">
                      <Target className="w-3 h-3" /> Targeted for {goal.deadline || "Ongoing"}
                    </div>
                  </div>
                </div>
                
                {/* Autopilot Master Switch */}
                <button 
                  onClick={() => toggleAutopilot(goalId)}
                  className={cn(
                    "flex items-center gap-2.5 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all shadow-lg",
                    isAutopilotOn 
                      ? "bg-green-500 border-green-500 text-black shadow-[0_0_20px_rgba(34,197,94,0.3)]" 
                      : "bg-white/5 text-muted-foreground border-white/10 hover:border-white/20"
                  )}
                >
                  <Zap className={cn("w-3.5 h-3.5", isAutopilotOn ? "fill-current" : "")} />
                  {isAutopilotOn ? 'Active' : 'Standby'}
                </button>
              </div>

              {/* Progress Engine */}
              <div className="space-y-6 relative z-10 bg-black/40 p-6 rounded-3xl border border-white/5 backdrop-blur-md">
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Current Stash</span>
                    <span className="text-3xl font-black text-white tracking-tighter">₹{currentAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Completion</span>
                    <span className={cn("text-3xl font-black tracking-tighter", isAutopilotOn ? "text-green-400" : "text-white")}>{progress}%</span>
                  </div>
                </div>
                
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className={cn(
                      "h-full rounded-full relative",
                      isAutopilotOn ? "bg-gradient-to-r from-green-400 to-emerald-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]" : "bg-white/20"
                    )}
                  />
                </div>
                
                <div className="flex justify-between items-center bg-white/5 px-4 py-3 rounded-2xl">
                   <div className="flex items-center gap-2 text-xs font-bold text-gray-300">
                     <span className="opacity-50">Remaining:</span> ₹{(targetAmount - currentAmount).toLocaleString()}
                   </div>
                   <div className="text-xs font-black text-orange-400 px-3 py-1 bg-orange-500/10 rounded-full border border-orange-500/20">
                     {isAutopilotOn ? "Safe Zone" : "Manual Required"}
                   </div>
                </div>
              </div>

              {/* Autonomous Logic Audit */}
              <div className="mt-8 relative z-10">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Bot className="w-3.5 h-3.5" /> Recent Autonomous Decisions
                  </h4>
                  <button 
                    onClick={() => setShowHistory(showHistory === goalId ? null : goalId)}
                    className="text-[10px] font-bold text-orange-400 hover:text-orange-300 transition-colors uppercase tracking-widest flex items-center gap-1"
                  >
                    <History className="w-3 h-3" /> Full Audit
                  </button>
                </div>

                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {actions.slice(0, showHistory === goalId ? 10 : (actions.length > 0 ? 1 : 0)).map((action: any, aIdx: number) => (
                      <motion.div 
                        key={aIdx} 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-4 items-start"
                      >
                         <div className={cn(
                           "mt-1 w-2 h-2 rounded-full shrink-0",
                           action.type === 'SUCCESS' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 
                           action.type === 'WARNING' ? 'bg-orange-500' : 'bg-blue-500'
                         )} />
                         <div>
                           <p className="text-sm font-bold text-gray-200 leading-tight">{action.text}</p>
                           <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-60 mt-1 block">{action.date}</span>
                         </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {!isAutopilotOn && (
                    <div className="p-6 rounded-2xl bg-orange-500/5 border border-orange-500/20 border-dashed flex items-center gap-4">
                      <AlertCircle className="w-5 h-5 text-orange-400 shrink-0" />
                      <p className="text-xs font-bold text-orange-200 leading-relaxed uppercase tracking-wide">
                        Warning: Manual goals are subject to 42% higher failure rates. Enable Autopilot to allow AI liquidity sweeps.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
