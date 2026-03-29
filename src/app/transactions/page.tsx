"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Plus, Search, Tag, Calendar, Wallet, Filter, Download, ArrowUpCircle, ArrowDownCircle, History, Sparkles, Check, X, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const INITIAL_MOCK_TRANSACTIONS = [
  { id: 1, title: "Netflix Subscription", amount: 649, type: "EXPENSE", category: "WANTS", date: new Date(2023, 10, 1).toISOString() },
  { id: 2, title: "Grocery Shopping", amount: 3200, type: "EXPENSE", category: "NEEDS", date: new Date(2023, 10, 2).toISOString() },
  { id: 3, title: "Freelance Payment", amount: 25000, type: "INCOME", category: "INCOME", date: new Date(2023, 10, 3).toISOString() },
  { id: 4, title: "SIP Investment", amount: 5000, type: "EXPENSE", category: "SAVINGS", date: new Date(2023, 10, 5).toISOString() },
  { id: 5, title: "Electricity Bill", amount: 2100, type: "EXPENSE", category: "NEEDS", date: new Date(2023, 10, 7).toISOString() },
  { id: 6, title: "Swiggy Order", amount: 450, type: "EXPENSE", category: "WANTS", date: new Date(2023, 10, 8).toISOString() },
];

export default function TransactionsPage() {
  const { user, isLoading } = useAuth();
  
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await fetch("/api/transactions");
        if (response.ok) {
          const data = await response.json();
          setTransactions(data);
        }
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
      } finally {
        setIsInitialLoad(false);
      }
    };
    fetchTransactions();
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  
  // Form States
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("EXPENSE");
  const [detectedCategory, setDetectedCategory] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Removed LocalStorage Effect since we now use the DB API

  const handleAutoCategorize = async () => {
    if (!title) return;
    setIsAnalyzing(true);
    setDetectedCategory(null);
    
    // Simulate AI Intelligence Processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const t = title.toLowerCase();
    let category = "WANTS"; // Default
    
    if (t.includes("rent") || t.includes("bill") || t.includes("elect") || t.includes("groc") || t.includes("fee") || t.includes("fess") || t.includes("rent") || t.includes("emi") || t.includes("gas") || t.includes("water")) {
      category = "NEEDS";
    } else if (t.includes("sip") || t.includes("invest") || t.includes("stock") || t.includes("mutual") || t.includes("save") || t.includes("gold")) {
      category = "SAVINGS";
    } else if (type === "INCOME" || t.includes("salary") || t.includes("bonus") || t.includes("dividend")) {
      category = "INCOME";
    } else if (t.includes("party") || t.includes("movie") || t.includes("trip") || t.includes("game") || t.includes("swiggy") || t.includes("zomato")) {
      category = "WANTS";
    }

    setDetectedCategory(category);
    setIsAnalyzing(false);
  };

  const handleAddTransaction = async () => {
    if (!title || !amount || !detectedCategory) return;

    const newTxData = {
      title,
      amount: Number(amount),
      type: (type === "INCOME" || detectedCategory === "INCOME") ? "INCOME" : "EXPENSE",
      category: detectedCategory,
      date: new Date().toISOString()
    };

    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTxData),
      });

      if (response.ok) {
        const savedTx = await response.json();
        setTransactions([savedTx, ...transactions]);
        resetForm();
      }
    } catch (error) {
      console.error("Failed to save transaction:", error);
    }
  };

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("EXPENSE");
    setDetectedCategory(null);
    setIsAdding(false);
  };

  if (isLoading || !user) return null;

  const filteredTransactions = transactions.filter((tx: any) => 
    tx.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-24"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 tracking-tight">
            Transaction Ledger
          </h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium flex items-center gap-2">
            <History className="w-4 h-4" /> Monitoring {transactions.length} verified operations.
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search history..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-orange-500/50 text-sm transition-all focus:ring-1 focus:ring-orange-500/50 font-medium"
            />
          </div>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-green-500 text-white px-6 h-12 rounded-2xl text-sm font-bold hover:opacity-90 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] group"
          >
            {isAdding ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            <span className="hidden sm:inline">{isAdding ? "Cancel Entry" : "Add Transaction"}</span>
          </button>
        </div>
      </div>

      {/* AI Intelligence Add Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="glass-card p-1 rounded-[2.5rem] bg-gradient-to-b from-orange-500/30 via-white/5 to-white/5 mb-10 shadow-2xl"
          >
             <div className="bg-[#050505]/95 backdrop-blur-3xl rounded-[2.4rem] p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 blur-[100px] rounded-full z-0"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center border border-orange-500/30">
                        <Sparkles className="w-6 h-6 text-orange-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-white tracking-tight">AI Intelligence Entry</h3>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Autonomous Category Resolver</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    {/* Entity Name */}
                    <div className="lg:col-span-4 space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Entity / Description</label>
                      <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Netflix Corp" 
                        className="w-full h-14 px-5 rounded-2xl bg-white/5 border border-white/10 focus:border-orange-500/50 focus:outline-none font-bold text-lg placeholder:text-muted-foreground/20 text-white transition-all" 
                      />
                    </div>

                    {/* Volume */}
                    <div className="lg:col-span-3 space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Volume (INR)</label>
                      <div className="relative">
                        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-orange-400 font-black text-xl">₹</span>
                        <input 
                          type="number" 
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          placeholder="0.00" 
                          className="w-full h-14 pl-12 pr-5 rounded-2xl bg-white/5 border border-white/10 focus:border-orange-500/50 focus:outline-none font-bold text-xl text-white transition-all" 
                        />
                      </div>
                    </div>

                    {/* Flow Type */}
                    <div className="lg:col-span-2 space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">Flow Type</label>
                      <select 
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full h-14 px-5 rounded-2xl bg-white/5 border border-white/10 focus:border-orange-500/50 focus:outline-none text-white font-bold uppercase tracking-wider text-sm transition-all appearance-none cursor-pointer"
                      >
                        <option value="EXPENSE">Expense</option>
                        <option value="INCOME">Income</option>
                      </select>
                    </div>

                    {/* AI Resolver Button */}
                    <div className="lg:col-span-3">
                      <button 
                        onClick={handleAutoCategorize}
                        disabled={!title || isAnalyzing}
                        className="w-full h-14 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 group disabled:opacity-50"
                      >
                        <Sparkles className={cn("w-5 h-5 text-orange-400 transition-transform", isAnalyzing ? "animate-spin" : "group-hover:scale-125")} />
                        {isAnalyzing ? "Analyzing Patterns..." : "Run AI Resolver"}
                      </button>
                    </div>
                  </div>

                  {/* AI Resolution Result */}
                  <AnimatePresence>
                    {detectedCategory && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-8 p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
                      >
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                              <Check className="w-6 h-6 text-green-400" />
                           </div>
                           <div>
                              <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">AI Intelligence Resolved</p>
                              <div className="flex items-center gap-2 mt-1">
                                 <span className="text-xl font-black text-white">Category: {detectedCategory}</span>
                                 <div className={cn(
                                   "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                                   detectedCategory === 'NEEDS' ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' :
                                   detectedCategory === 'WANTS' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                                   detectedCategory === 'SAVINGS' ? 'bg-purple-500/10 text-purple-400 border-purple-500/30' :
                                   'bg-green-500/10 text-green-400 border-green-500/30'
                                 )}>
                                   Match Found
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="flex gap-3 w-full md:w-auto">
                           <button 
                             onClick={() => setDetectedCategory(null)}
                             className="flex-1 md:flex-none h-12 px-6 rounded-xl border border-white/5 hover:bg-white/5 text-sm font-bold text-muted-foreground"
                           >
                             Discard
                           </button>
                           <button 
                             onClick={handleAddTransaction}
                             disabled={!amount}
                             className="flex-1 md:flex-none h-12 px-8 rounded-xl bg-green-500 hover:bg-green-400 text-black text-sm font-black uppercase tracking-widest shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all"
                           >
                             Confirm & Commit
                           </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transactions Table Section */}
      <div className="glass-card rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl relative bg-black/40 backdrop-blur-xl">
        <div className="absolute inset-0 bg-white/[0.01] pointer-events-none"></div>
        
        {/* Table Toolbar */}
        <div className="p-8 border-b border-white/5 flex flex-wrap justify-between items-center gap-6 bg-white/[0.02]">
           <div className="flex items-center gap-4">
             <div className="flex flex-col">
                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Historical Audit Feed</span>
                <span className="text-[10px] font-bold text-orange-500/80 px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/20 w-fit">Live Synchronization Active</span>
             </div>
           </div>
           <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-xs font-bold text-gray-300">
                <Filter className="w-4 h-4" /> Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-xs font-bold text-gray-300">
                <Download className="w-4 h-4" /> Export
              </button>
           </div>
        </div>

        <div className="overflow-x-auto relative">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-white/5">
                <th className="p-8 pl-10 font-black">Counterparty / Description</th>
                <th className="p-8 font-black text-center">AI Logic Tag</th>
                <th className="p-8 font-black">Execution Timestamp</th>
                <th className="p-8 pr-10 font-black text-right">Value Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-20 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-30">
                       <AlertCircle className="w-12 h-12" />
                       <p className="font-bold text-xl uppercase tracking-tighter">No intelligence data points found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx: any, idx: number) => (
                  <motion.tr 
                    initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }}
                    key={tx.id} className="hover:bg-white/[0.03] transition-all group relative border-b border-white/[0.02]"
                  >
                    <td className="p-8 pl-10">
                      <div className="flex items-center gap-6">
                        <div className={cn(
                          "w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 shadow-2xl relative overflow-hidden",
                          tx.type === 'INCOME' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-white/5 text-muted-foreground border border-white/10'
                        )}>
                          {tx.type === 'INCOME' ? <ArrowUpCircle className="w-7 h-7" /> : <ArrowDownCircle className="w-7 h-7" />}
                          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-black text-xl text-white group-hover:text-orange-300 transition-colors tracking-tighter uppercase">{tx.title}</span>
                          <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-[0.2em] mt-1">HASH_ID_{tx.id.toString().slice(-8)}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-8">
                       <div className="flex justify-center">
                          <span className={cn(
                            "text-[10px] px-4 py-2 rounded-xl font-black uppercase tracking-widest border shadow-sm",
                            tx.category === 'NEEDS' ? 'bg-blue-500/10 text-blue-400 border-blue-500/40' :
                            tx.category === 'WANTS' ? 'bg-orange-500/10 text-orange-400 border-orange-500/40' :
                            tx.category === 'SAVINGS' ? 'bg-purple-500/10 text-purple-400 border-purple-500/40' :
                            tx.category === 'INCOME' ? 'bg-green-500/10 text-green-400 border-green-500/40' : 
                            'bg-gray-500/10 text-gray-400 border-gray-500/40'
                          )}>
                            {tx.category}
                          </span>
                       </div>
                    </td>
                    <td className="p-8">
                      <div className="flex items-center gap-3 text-muted-foreground font-black text-xs uppercase tracking-widest">
                        <Calendar className="w-4 h-4 opacity-30 text-orange-400" /> {new Date(tx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </td>
                    <td className={cn(
                      "p-8 pr-10 text-right font-black text-2xl tracking-tighter",
                      tx.type === 'INCOME' ? 'text-green-400' : 'text-white'
                    )}>
                      <div className="flex flex-col items-end">
                        <span className="drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">{tx.type === 'INCOME' ? '+' : '-'}₹{tx.amount.toLocaleString()}</span>
                        <div className="flex items-center gap-1.5 mt-1">
                           <div className="w-1.5 h-1.5 rounded-full bg-orange-500/50 animate-pulse"></div>
                           <span className="text-[9px] font-black text-muted-foreground/30 uppercase tracking-[0.1em]">Ledger Validated</span>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
