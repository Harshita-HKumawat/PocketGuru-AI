"use client";

import { motion, AnimatePresence } from "framer-motion";
import { User, Shield, Bell, Settings2, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

type Tab = "profile" | "notifications" | "security" | "preferences";

export default function SettingsPage() {
  const { user, isLoading, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  if (isLoading || !user) return null;

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "preferences", label: "Preferences", icon: Settings2 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Settings
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your account preferences and application settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="md:col-span-1 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`p-4 rounded-xl flex items-center gap-4 transition-all cursor-pointer border ${
                  isActive 
                    ? "glass-card bg-white/[0.05] border-white/20 text-primary shadow-[0_0_15px_rgba(139,92,246,0.1)]" 
                    : "bg-transparent border-transparent text-muted-foreground hover:bg-white/[0.02] hover:text-white"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                <span className="font-medium text-sm">{tab.label}</span>
              </div>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="md:col-span-3 space-y-6 min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full"></div>
                   <h3 className="text-lg font-semibold mb-6 text-white relative z-10">Profile Information</h3>
                   
                   <div className="space-y-4 relative z-10 max-w-md">
                     <div>
                       <label className="block text-sm text-muted-foreground mb-1">Email Address</label>
                       <input 
                         disabled 
                         type="email" 
                         value={user.email || ""} 
                         className="w-full h-10 px-3 rounded-lg bg-black/40 border border-white/10 focus:border-primary focus:outline-none text-muted-foreground cursor-not-allowed" 
                       />
                       <p className="text-xs text-muted-foreground mt-1">Your email is managed by your authentication provider.</p>
                     </div>
                     <div>
                       <label className="block text-sm text-muted-foreground mb-1">Display Name</label>
                       <input 
                         type="text" 
                         defaultValue={user.name || ""} 
                         placeholder="Enter your name"
                         className="w-full h-10 px-3 rounded-lg bg-black/40 border border-white/10 focus:border-primary focus:outline-none text-white transition-colors" 
                       />
                     </div>
                     <button className="bg-primary/90 hover:bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                       Save Changes
                     </button>
                   </div>
                </div>

                <div className="glass-card p-6 rounded-2xl border border-red-500/20 bg-red-500/5">
                   <h3 className="text-lg font-semibold mb-2 text-white">Danger Zone</h3>
                   <p className="text-sm text-muted-foreground mb-4">Log out of your account on this device.</p>
                   <button 
                     onClick={logout}
                     className="flex items-center gap-2 bg-red-500/10 text-red-500 px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-500/20 border border-red-500/20 transition-all"
                   >
                     <LogOut className="w-4 h-4" /> Sign Out
                   </button>
                </div>
              </motion.div>
            )}

            {activeTab === "notifications" && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full"></div>
                  <h3 className="text-lg font-semibold mb-6 text-white relative z-10">Notification Preferences</h3>
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">Email Alerts</p>
                        <p className="text-sm text-muted-foreground">Receive daily summaries and unusual activity alerts via email.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>

                    <div className="w-full h-px bg-white/5"></div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">Push Notifications</p>
                        <p className="text-sm text-muted-foreground">Get instant alerts for important transactions and goals.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-green-500/10 blur-3xl rounded-full"></div>
                  <h3 className="text-lg font-semibold mb-6 text-white relative z-10">Security Settings</h3>
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">Add an extra layer of security to your account.</p>
                      </div>
                      <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-white/10">
                        Enable 2FA
                      </button>
                    </div>

                    <div className="w-full h-px bg-white/5"></div>

                    <div>
                      <h4 className="font-medium text-white mb-4">Change Password</h4>
                      <div className="space-y-4 max-w-md">
                        <input 
                          type="password" 
                          placeholder="Current Password"
                          className="w-full h-10 px-3 rounded-lg bg-black/40 border border-white/10 focus:border-primary focus:outline-none text-white transition-colors" 
                        />
                        <input 
                          type="password" 
                          placeholder="New Password"
                          className="w-full h-10 px-3 rounded-lg bg-black/40 border border-white/10 focus:border-primary focus:outline-none text-white transition-colors" 
                        />
                        <button className="bg-primary/90 hover:bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                          Update Password
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "preferences" && (
              <motion.div
                key="preferences"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full"></div>
                  <h3 className="text-lg font-semibold mb-6 text-white relative z-10">App Preferences</h3>
                  
                  <div className="space-y-6 relative z-10 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Default Currency</label>
                      <select className="w-full h-10 px-3 rounded-lg bg-black/40 border border-white/10 focus:border-primary focus:outline-none text-white cursor-pointer appearance-none">
                        <option value="INR">₹ (INR) Indian Rupee</option>
                        <option value="USD">$ (USD) US Dollar</option>
                        <option value="EUR">€ (EUR) Euro</option>
                        <option value="GBP">£ (GBP) British Pound</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Theme</label>
                      <select className="w-full h-10 px-3 rounded-lg bg-black/40 border border-white/10 focus:border-primary focus:outline-none text-white cursor-pointer appearance-none">
                        <option value="dark">Dark Mode (Default)</option>
                        <option value="light">Light Mode</option>
                        <option value="system">System Default</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Start of the Month</label>
                      <select className="w-full h-10 px-3 rounded-lg bg-black/40 border border-white/10 focus:border-primary focus:outline-none text-white cursor-pointer appearance-none">
                        <option value="1">1st of the month</option>
                        <option value="last">Last day of the month</option>
                        <option value="custom">Custom date</option>
                      </select>
                      <p className="text-xs text-muted-foreground mt-2">This determines when your monthly budget resets.</p>
                    </div>

                    <button className="bg-primary/90 hover:bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                      Save Preferences
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
