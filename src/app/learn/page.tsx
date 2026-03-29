"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BookOpen, Star, Trophy, ArrowRight, CheckCircle2, Flame, BrainCircuit, Clock, ShieldAlert, Sparkles, AlertCircle } from "lucide-react";
import { LearnService, Module, UserProgress } from "@/lib/services/LearnService";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function LearnDashboard() {
  const { user, isLoading } = useAuth();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [recommended, setRecommended] = useState<Module | null>(null);

  useEffect(() => {
    if (!user) return;
    
    // Fetch user progress and modules from our robust mock service
    const prog = LearnService.getUserProgress(user.email || user.name);
    setProgress(prog);
    
    const allModules = LearnService.getModules();
    setModules(allModules);

    // AI Recommendation Logic (Mocked based on user context)
    // For Hackathon: If balance is low, suggest Budgeting. Otherwise Investing.
    if ((user.currentBalance || 0) < 50000) {
      setRecommended(allModules.find(m => m.id === "m_basics") || allModules[0]);
    } else {
      setRecommended(allModules.find(m => m.id === "m_investing") || allModules[0]);
    }

  }, [user]);

  if (isLoading || !progress || !user) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading AI Engine...</div>;

  const totalScores = Object.values(progress.scores).reduce((a, b) => a + b, 0);
  const avgScore = progress.completedModules.length > 0 
    ? Math.round(totalScores / progress.completedModules.length) 
    : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-24"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-yellow-500 to-green-500 tracking-tight">
            Financial Education
          </h1>
          <p className="text-muted-foreground mt-2 text-sm max-w-xl leading-relaxed">
            Improve your financial literacy with interactive AI-powered learning modules. Earn XP, conquer quizzes, and master wealth building.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="glass px-4 py-2 rounded-xl flex items-center gap-2 border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500/20" />
            <span className="font-bold text-white">{progress.streakDays} Day Streak</span>
          </div>
          <div className="glass px-4 py-2 rounded-xl flex items-center gap-2 border border-blue-500/20">
            <Star className="w-5 h-5 text-blue-400 fill-blue-400/20" />
            <span className="font-bold text-white">{progress.xp} XP</span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          icon={<BookOpen className="w-6 h-6 text-green-400" />}
          value={progress.completedModules.length.toString()}
          label="Modules Completed"
          color="bg-green-500/10 border-green-500/20"
        />
        <StatsCard 
          icon={<Trophy className="w-6 h-6 text-yellow-400" />}
          value={Math.floor(progress.xp / 100).toString()} // Mock badge calc
          label="Badges Earned"
          color="bg-yellow-500/10 border-yellow-500/20"
        />
        <StatsCard 
          icon={<BrainCircuit className="w-6 h-6 text-purple-400" />}
          value={`${avgScore}%`}
          label="Average Score"
          color="bg-purple-500/10 border-purple-500/20"
        />
      </div>

      {/* AI Recommendation */}
      {recommended && (
        <div className="relative overflow-hidden glass-card rounded-2xl p-1 p-[1px] bg-gradient-to-r from-orange-500 via-yellow-500 to-green-500 group">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-yellow-500 to-green-500 opacity-20 group-hover:opacity-40 transition-opacity blur-xl"></div>
          <div className="relative bg-background/90 backdrop-blur-xl p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-4 items-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-orange-500 to-green-500 p-[1px] flex-shrink-0 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                <div className="w-full h-full bg-black/50 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-green-400">AI Suggested Path</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{recommended.title}</h3>
                <p className="text-sm text-gray-400 max-w-md">Based on your recent transactions and current balance, I highly recommend mastering this topic next.</p>
              </div>
            </div>
            <Link href={`/learn/${recommended.id}`} className="shrink-0 w-full md:w-auto text-center px-8 py-3 rounded-xl font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all">
              Start Pathway
            </Link>
          </div>
        </div>
      )}

      {/* Module Grid */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Learning Paths</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {modules.map((mod, idx) => {
            const isCompleted = progress.completedModules.includes(mod.id);
            const score = progress.scores[mod.id] || 0;
            
            return (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                key={mod.id}
                className={cn(
                  "relative glass-card rounded-3xl p-6 flex flex-col transition-all group overflow-hidden hover:-translate-y-1 hover:shadow-2xl",
                  isCompleted ? "border-green-500/30 hover:shadow-green-500/10" : "border-white/10 hover:border-white/30"
                )}
              >
                {/* Background Glow */}
                <div className={cn(
                  "absolute -right-20 -top-20 w-48 h-48 blur-[80px] rounded-full z-0 transition-opacity",
                  isCompleted ? "bg-green-500/20" : "bg-orange-500/10 opacity-0 group-hover:opacity-100"
                )}></div>

                <div className="relative z-10 flex justify-between items-start mb-6">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner",
                    isCompleted ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-white/5 text-white border border-white/10"
                  )}>
                    {mod.category === "budgeting" && <AlertCircle className="w-6 h-6" />}
                    {mod.category === "savings" && <ShieldAlert className="w-6 h-6" />}
                    {mod.category === "investing" && <BrainCircuit className="w-6 h-6" />}
                  </div>
                  <div className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                    mod.difficulty === "Beginner" ? "bg-green-500/10 text-green-400" :
                    mod.difficulty === "Intermediate" ? "bg-yellow-500/10 text-yellow-400" :
                    "bg-red-500/10 text-red-400"
                  )}>
                    {mod.difficulty}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 relative z-10">{mod.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 line-clamp-2 relative z-10">{mod.description}</p>
                
                <div className="flex items-center gap-4 mb-6 text-xs font-medium text-gray-400 relative z-10">
                  <div className="flex items-center gap-1.5 bg-black/30 px-2 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5" />
                    {mod.durationMinutes} min
                  </div>
                  <div className="flex items-center gap-1.5 bg-black/30 px-2 py-1 rounded-lg">
                    <BookOpen className="w-3.5 h-3.5" />
                    {mod.lessons.length} lessons
                  </div>
                </div>

                <div className="mt-auto relative z-10">
                  {isCompleted ? (
                    <div className="w-full flex justify-between items-center text-sm font-bold text-green-400 bg-green-500/10 px-4 py-3 rounded-xl border border-green-500/20">
                      <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Mastered</span>
                      <span>{score}% Score</span>
                    </div>
                  ) : (
                    <Link href={`/learn/${mod.id}`} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 border border-white/10 transition-colors shadow-lg">
                      Start Learning <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function StatsCard({ icon, value, label, color }: { icon: any, value: string, label: string, color: string }) {
  return (
    <div className={cn("glass-card p-6 rounded-3xl flex items-center gap-4 relative overflow-hidden group border transition-colors", color)}>
      <div className="absolute top-0 right-0 w-24 h-24 bg-current opacity-10 blur-2xl rounded-full"></div>
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center bg-black/40 border", color.replace('bg-', 'border-').split(' ')[0])}>
        {icon}
      </div>
      <div>
        <h4 className="text-3xl font-black text-white">{value}</h4>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
