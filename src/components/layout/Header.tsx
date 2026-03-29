"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Search, Star, Activity } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export function Header() {
  const { user } = useAuth();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  
  if (!user) {
    return (
      <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 glass border-b">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-wide text-gradient">PocketGuru AI</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link 
            href="/sign-in" 
            className="text-sm font-medium text-orange-400 hover:text-orange-300 transition-colors"
          >
            Sign In
          </Link>
          <Link 
            href="/sign-up" 
            className="px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-green-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
        </div>
      </header>
    );
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/chat?q=${encodeURIComponent(query)}`);
      setQuery("");
    }
  };

  const mockNotifications = [
    { id: 1, text: "AI Coach: Your savings rate dropped below 20%.", time: "1h ago", unread: true },
    { id: 2, text: "System: 'Europe Trip' goal is on track.", time: "5h ago", unread: false },
    { id: 3, text: "Transaction: ₹50,000 credited (Salary).", time: "1d ago", unread: false },
  ];

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 glass border-b">
      
      <div className="flex-1 flex justify-start items-center">
        {/* Placeholder for Breadcrumbs or Welcome text */}
        <div>
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-green-500">
            Welcome back, {user.name.split(' ')[0]}
          </h2>
          <p className="text-sm text-muted-foreground hidden sm:block">Here is your financial overview.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 relative">
        <form onSubmit={handleSearch} className="relative hidden md:flex items-center">
          <Search className="w-4 h-4 absolute left-3 text-muted-foreground" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask AI Coach..." 
            className="w-64 h-10 pl-10 pr-4 rounded-full bg-white/5 border border-white/10 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 text-sm transition-all text-white placeholder:text-muted-foreground"
          />
        </form>

        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-10 h-10 rounded-full glass hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <Bell className="w-5 h-5 text-muted-foreground hover:text-white" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-background animate-pulse"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 glass-card rounded-2xl border border-white/10 shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-4">
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5 backdrop-blur-md">
                <h3 className="font-semibold text-white">Notifications</h3>
                <span className="text-xs text-orange-400 cursor-pointer hover:text-orange-300">Mark all read</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {mockNotifications.map(notification => (
                  <div key={notification.id} className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer flex gap-3 ${notification.unread ? 'bg-orange-500/5' : ''}`}>
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${notification.unread ? 'bg-orange-500' : 'bg-transparent'}`}></div>
                    <div>
                      <p className={`text-sm ${notification.unread ? 'text-white' : 'text-gray-300'}`}>{notification.text}</p>
                      <span className="text-xs text-muted-foreground mt-1">{notification.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center bg-black/40 hover:bg-black/60 transition-colors cursor-pointer border-t border-white/5">
                <span className="text-sm text-muted-foreground hover:text-white">View all notifications</span>
              </div>
            </div>
          )}
        </div>
        
        <button className="w-10 h-10 flex md:hidden items-center justify-center">
          {/* Mobile menu space */}
        </button>
      </div>
    </header>
  );
}
