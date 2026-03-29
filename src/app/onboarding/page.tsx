"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Activity, Target, Wallet, Briefcase, User, Mail, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function OnboardingPage() {
  const { login } = useAuth();
  const router = useRouter();
  
  const [step, setStep] = useState(0); // 0 = Email Input, 1-3 = Registration
  const [isExistingUser, setIsExistingUser] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    role: "user",
    incomeType: "fixed",
    monthlyIncome: 0,
    currentBalance: 0,
    financialGoal: "saving"
  });

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const checkEmailAndProceed = () => {
    if (!emailInput.trim() || !emailInput.includes("@")) return;
    
    // Check mock database in local storage
    const allUsersStr = localStorage.getItem("pocketguru_all_users");
    const allUsers = allUsersStr ? JSON.parse(allUsersStr) : [];
    
    const existing = allUsers.find((u: any) => u.email === emailInput.toLowerCase());
    
    if (existing) {
      // It's an existing user, log them in directly
      login(existing);
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 500);
    } else {
      // New user, proceed to registration
      setFormData({ ...formData, email: emailInput.toLowerCase() });
      setStep(1);
    }
  };

  const handleFinish = () => {
    // Save to mock database
    const allUsersStr = localStorage.getItem("pocketguru_all_users");
    const allUsers = allUsersStr ? JSON.parse(allUsersStr) : [];
    allUsers.push(formData);
    localStorage.setItem("pocketguru_all_users", JSON.stringify(allUsers));
    
    // Log the user in
    login(formData);
    setTimeout(() => {
      window.location.href = "/dashboard"; // Force full reload to reset layout and go to dashboard
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] p-4">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/20 blur-[120px] rounded-full pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg glass-card p-8 rounded-3xl z-10 border border-white/10 shadow-2xl"
      >
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-orange-500/20 to-green-500/20 flex items-center justify-center border border-white/10 shadow-[0_0_20px_rgba(249,115,22,0.2)]">
            <Activity className="w-6 h-6 text-orange-400" />
          </div>
        </div>

        {step > 0 && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4 px-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col items-center gap-2 relative z-10">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                    step >= i ? "bg-gradient-to-r from-orange-500 to-green-500 text-white shadow-[0_0_10px_rgba(34,197,94,0.3)]" : "glass text-muted-foreground"
                  )}>
                    {i}
                  </div>
                </div>
              ))}
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative -mt-6 z-0">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-500 to-green-500"
                initial={{ width: "33%" }}
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        <div className="min-h-[300px] mt-8">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step-0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-3xl font-bold mb-2 tracking-tight text-center">Sign In</h2>
                <p className="text-muted-foreground mb-8 text-center text-sm">Enter your email to log in or create a new account.</p>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input 
                        type="email" 
                        placeholder="you@example.com"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && checkEmailAndProceed()}
                        className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white placeholder:text-white/20"
                      />
                    </div>
                  </div>
                  
                  <button 
                    onClick={checkEmailAndProceed}
                    disabled={!emailInput.includes("@")}
                    className="w-full flex justify-center items-center gap-2 h-12 rounded-xl text-sm font-medium bg-gradient-to-r from-orange-500 to-green-500 text-white disabled:opacity-50 hover:opacity-90 transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step-1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-3xl font-bold mb-2 tracking-tight">Create Account</h2>
                <p className="text-muted-foreground mb-6">Let's set up your autonomous financial co-pilot.</p>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Account Type</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setFormData({...formData, role: "user"})}
                        className={cn("p-4 rounded-xl border text-left transition-all flex items-center gap-3", 
                          formData.role === "user" ? "bg-orange-500/10 border-orange-500/50" : "glass border-white/5 hover:bg-white/5")}
                      >
                        <User className={cn("w-5 h-5", formData.role === "user" ? "text-orange-400" : "text-muted-foreground")} />
                        <div>
                          <h4 className="font-semibold text-white text-sm">Personal</h4>
                          <p className="text-xs text-muted-foreground">Manage my money</p>
                        </div>
                      </button>
                      <button 
                        onClick={() => setFormData({...formData, role: "consultant"})}
                        className={cn("p-4 rounded-xl border text-left transition-all flex items-center gap-3", 
                          formData.role === "consultant" ? "bg-green-500/10 border-green-500/50" : "glass border-white/5 hover:bg-white/5")}
                      >
                        <Briefcase className={cn("w-5 h-5", formData.role === "consultant" ? "text-green-400" : "text-muted-foreground")} />
                        <div>
                          <h4 className="font-semibold text-white text-sm">Consultant</h4>
                          <p className="text-xs text-muted-foreground">Advise others</p>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">What should we call you?</label>
                    <input 
                      type="text" 
                      placeholder="E.g., Simran"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white placeholder:text-white/20"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step-2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-3xl font-bold mb-2 tracking-tight">Financial Overview</h2>
                <p className="text-muted-foreground mb-6">Help the AI understand your baseline.</p>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Income Type</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setFormData({...formData, incomeType: "fixed"})}
                        className={cn("p-3 rounded-xl border text-center transition-all", 
                          formData.incomeType === "fixed" ? "bg-orange-500/10 border-orange-500/50 text-white" : "glass border-white/5 hover:bg-white/5 text-muted-foreground")}
                      >
                        <h4 className="font-medium text-sm">Fixed Salary</h4>
                      </button>
                      <button 
                        onClick={() => setFormData({...formData, incomeType: "irregular"})}
                        className={cn("p-3 rounded-xl border text-center transition-all", 
                          formData.incomeType === "irregular" ? "bg-orange-500/10 border-orange-500/50 text-white" : "glass border-white/5 hover:bg-white/5 text-muted-foreground")}
                      >
                        <h4 className="font-medium text-sm">Freelance/Gig</h4>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Average Monthly Income (₹)</label>
                    <div className="relative">
                      <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input 
                        type="number" 
                        placeholder="e.g., 50000"
                        value={formData.monthlyIncome || ""}
                        onChange={(e) => setFormData({...formData, monthlyIncome: Number(e.target.value)})}
                        onWheel={(e) => (e.target as HTMLElement).blur()}
                        className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white placeholder:text-white/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Current Total Balance (₹)</label>
                    <div className="relative">
                      <Activity className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input 
                        type="number" 
                        placeholder="e.g., 150000"
                        value={formData.currentBalance || ""}
                        onChange={(e) => setFormData({...formData, currentBalance: Number(e.target.value)})}
                        onWheel={(e) => (e.target as HTMLElement).blur()}
                        className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/50 transition-all text-white placeholder:text-white/20"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step-3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-3xl font-bold mb-2 tracking-tight">Primary Goal</h2>
                <p className="text-muted-foreground mb-6">What are we optimizing for?</p>
                
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { id: "saving", label: "Build Savings / Emergency Fund", icon: Wallet },
                    { id: "travel", label: "Save for a Vacation", icon: Target },
                    { id: "investment", label: "Start Investing", icon: Activity },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button 
                        key={item.id}
                        onClick={() => setFormData({...formData, financialGoal: item.id})}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-xl border transition-all text-left",
                          formData.financialGoal === item.id ? "bg-gradient-to-r from-orange-500/10 to-green-500/10 border-green-500/50 shadow-md" : "glass border-white/5 hover:bg-white/5"
                        )}
                      >
                        <div className={cn("p-2 rounded-lg", formData.financialGoal === item.id ? "bg-gradient-to-r from-orange-500 to-green-500 text-white" : "glass text-muted-foreground")}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-white">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {step > 0 && (
          <div className="mt-8 flex justify-between">
            <button 
              onClick={handlePrev}
              disabled={step === 0}
              className="px-6 py-2 rounded-xl text-sm font-medium text-white disabled:opacity-30 transition-opacity"
            >
              Back
            </button>
            
            {step < 3 ? (
              <button 
                onClick={handleNext}
                disabled={(step === 1 && !formData.name) || (step === 2 && (!formData.monthlyIncome || !formData.currentBalance))}
                className="px-6 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-orange-500 to-green-500 text-white disabled:opacity-50 hover:opacity-90 transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)]"
              >
                Continue
              </button>
            ) : (
              <button 
                onClick={handleFinish}
                className="px-6 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-orange-500 to-green-500 text-white hover:opacity-90 transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)] relative overflow-hidden group"
              >
                <span className="relative z-10">Launch AI Co-Pilot</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
