import React, { createContext, useContext, useState, useEffect } from "react";
import { useUser, useAuth as useClerkAuth } from "@clerk/nextjs";

interface User {
  name: string;
  incomeType: string;
  monthlyIncome: number;
  financialGoal: string;
  currentBalance?: number;
  role?: string;
  email?: string;
}

interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const GUEST_COOKIE = "pg_demo_guest=1; path=/; max-age=604800";
const CLEAR_GUEST = "pg_demo_guest=; path=/; max-age=0";

function setDemoGuestCookie(on: boolean) {
  if (typeof document === "undefined") return;
  document.cookie = on ? GUEST_COOKIE : CLEAR_GUEST;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user: clerkUser, isLoaded: clerkLoaded } = useUser();
  const { signOut } = useClerkAuth();
  
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (clerkLoaded) {
      if (clerkUser) {
        // Sync Clerk user with our app's User interface
        const baseUser: User = {
          name: clerkUser.fullName || clerkUser.username || "User",
          email: clerkUser.primaryEmailAddress?.emailAddress || "",
          incomeType: "fixed",
          monthlyIncome: 50000,
          financialGoal: "Saving",
          currentBalance: 25000,
        };

        // Try to load extra metadata from localStorage (prototype stage)
        const stored = localStorage.getItem("pocketguru_user");
        if (stored) {
          const storedUser = JSON.parse(stored);
          setUser({ ...baseUser, ...storedUser, name: baseUser.name, email: baseUser.email });
        } else {
          setUser(baseUser);
        }
        // If we are logged in with Clerk, we don't need the guest cookie
        // But we shouldn't necessarily clear it if the user wants to stay as guest? 
        // No, Clerk should take precedence.
        setDemoGuestCookie(false);
      } else {
        // Not logged in with Clerk. Check if we have a guest session.
        const isGuest = typeof document !== "undefined" && document.cookie.includes("pg_demo_guest=1");
        const stored = typeof window !== 'undefined' ? localStorage.getItem("pocketguru_user") : null;
        
        if (isGuest && stored) {
          setUser(JSON.parse(stored));
        } else if (isGuest) {
          setUser({
            name: "PocketGuru Guest",
            email: "guest@pocketguru.ai",
            incomeType: "fixed",
            monthlyIncome: 75000,
            financialGoal: "Wealth Building",
            currentBalance: 150000,
            role: "user"
          });
        } else {
          setUser(null);
        }
      }
      setIsLoading(false);
    }
  }, [clerkUser, clerkLoaded]);

  const login = (userData: User) => {
    // In Clerk mode, redirect is handled by middleware, but we preserve metadata
    setUser(userData);
    localStorage.setItem("pocketguru_user", JSON.stringify(userData));
    setDemoGuestCookie(true);
  };

  const logout = async () => {
    try {
      await signOut();
    } catch {
      /* demo / no session */
    }
    setUser(null);
    localStorage.removeItem("pocketguru_user");
    setDemoGuestCookie(false);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
