"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Activity, Shield, TrendingUp } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LandingPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  // Protect route if user is already logged in
  useEffect(() => {
    if (!isLoading && user) {
      router.push("/dashboard");
    }
  }, [user, isLoading, router]);

  if (isLoading || user) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-[100vh] text-center px-6 py-20 bg-background relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-[20%] w-[600px] h-[400px] bg-green-500/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      {/* Main Hero Content */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl w-full z-10 flex flex-col items-center"
      >
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/5 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span className="text-sm font-medium text-orange-200">The Future of Personal Finance</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          Your Personal <br className="hidden md:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-green-500">
            AI Financial Companion
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          PocketGuru AI isn't just a tracker—it's a smart autonomous operating system that analyzes, predicts, and guides your wealth-building journey in real-time.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/sign-up" className="relative group overflow-hidden rounded-full p-[1px]">
            <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-green-500 rounded-full opacity-70 group-hover:opacity-100 transition-opacity"></span>
            <div className="relative px-8 py-4 bg-background/90 backdrop-blur-md rounded-full flex items-center justify-center gap-2 group-hover:bg-background/40 transition-colors">
              <span className="font-semibold text-white">Start Your Journey</span>
              <ArrowRight className="w-5 h-5 text-white transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
          
          <Link href="/sign-in" className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 font-semibold text-white transition-colors flex items-center justify-center">
            Sign In
          </Link>
        </div>
      </motion.div>

      {/* Feature Snippets */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        className="mt-32 max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-6 z-10"
      >
        <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-4 border border-orange-500/20">
            <Activity className="w-6 h-6 text-orange-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Smart Insights Engine</h3>
          <p className="text-sm text-muted-foreground">Automatically analyzes every transaction to find hidden saving opportunities.</p>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mb-4 border border-green-500/20">
            <Shield className="w-6 h-6 text-green-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Risk Detection</h3>
          <p className="text-sm text-muted-foreground">Detects overspending patterns and warns you before you run out of cash.</p>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 border border-blue-500/20">
            <TrendingUp className="w-6 h-6 text-blue-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Future Simulation</h3>
          <p className="text-sm text-muted-foreground">Simulate wealth building strategies across multiple dynamic time horizons.</p>
        </div>
      </motion.div>
    </div>
  );
}
