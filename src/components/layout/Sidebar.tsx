"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Wallet, Target, Activity, Settings, MessageSquare, Menu, LogOut, Lightbulb, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Insights", href: "/insights", icon: Lightbulb },
  { name: "Transactions", href: "/transactions", icon: Wallet },
  { name: "Simulation", href: "/simulation", icon: Activity },
  { name: "Goals", href: "/goals", icon: Target },
  { name: "Learn", href: "/learn", icon: BookOpen },
  { name: "AI Coach", href: "/chat", icon: MessageSquare },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  
  if (!user) return null;

  return (
    <>
      <button 
        className="md:hidden fixed top-4 right-4 z-50 p-2 glass rounded-full"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        <Menu className="w-5 h-5 text-primary" />
      </button>

      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-40 h-screen w-64 glass border-r transition-transform md:translate-x-0 duration-300",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-center h-20 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-wide text-gradient">PocketGuru AI</span>
          </Link>
        </div>
        
        <div className="px-4 py-6 flex flex-col gap-2 relative h-[calc(100vh-80px)]">
          <div className="flex-1 flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_rgba(139,92,246,0.1)]" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-white"
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-md"></div>
                  )}
                  <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", isActive && "text-primary")} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-auto glass-card p-4 rounded-xl relative overflow-hidden flex justify-between items-center group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/20 blur-2xl rounded-full"></div>
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent p-[2px]">
                <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">{user.name.charAt(0).toUpperCase()}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-white truncate max-w-[100px]">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.incomeType}</p>
              </div>
            </div>
            <button 
              onClick={() => {
                logout();
                window.location.href = '/';
              }} 
              className="relative z-10 p-2 hover:bg-white/10 rounded-lg text-muted-foreground hover:text-white"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
