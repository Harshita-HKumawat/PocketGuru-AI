"use client";

import { motion } from "framer-motion";
import { useState, useEffect, Suspense, useRef } from "react";
import { Send, Bot, User as UserIcon, MoreHorizontal } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";

function ChatContent() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! I am your AI Financial Co-Pilot. I've analyzed your recent spending and notice you're on track for your Travel Goal. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const searchParams = useSearchParams();
  const router = useRouter();
  const hasInitialized = useRef(false);

  // Auto-send query if passed in URL
  useEffect(() => {
    const q = searchParams.get("q");
    if (q && !hasInitialized.current) {
      hasInitialized.current = true;
      // Remove query from URL immediately so it doesn't re-trigger on reload
      router.replace("/chat");
      handleSend(q);
    }
  }, [searchParams, router]);

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim()) return;
    
    const newMessages = [...messages, { role: "user", text: textToSend }];
    setMessages(newMessages);
    if (!messageText) {
      setInput("");
    }
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, user: { financialGoal: "travel" } })
      });
      const data = await response.json();
      
      setMessages(prev => [...prev, { role: "assistant", text: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "assistant", text: "I'm sorry, I'm having trouble connecting to my agent network right now." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-[calc(100vh-8rem)] flex flex-col"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          AI Financial Coach
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">Ask about your spending, budget, or financial goals.</p>
      </div>

      <div className="flex-1 glass rounded-2xl border border-white/5 flex flex-col overflow-hidden relative">
        {/* Chat Background Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10">
          {messages.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i} 
              className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center border ${
                msg.role === 'user' ? 'bg-white/10 border-white/20' : 'bg-primary/20 border-primary/30 shadow-[0_0_15px_rgba(139,92,246,0.3)]'
              }`}>
                {msg.role === 'user' ? <UserIcon className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-primary" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-tr-sm' 
                  : 'glass border border-white/10 text-gray-200 rounded-tl-sm'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 max-w-[80%]">
              <div className="w-10 h-10 shrink-0 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div className="p-4 rounded-2xl glass border border-white/10 rounded-tl-sm flex items-center gap-1">
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.4 }} className="w-2 h-2 bg-primary rounded-full" />
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.4, delay: 0.2 }} className="w-2 h-2 bg-primary rounded-full" />
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.4, delay: 0.4 }} className="w-2 h-2 bg-primary rounded-full" />
              </div>
            </motion.div>
          )}
        </div>

        <div className="p-4 bg-black/40 border-t border-white/5 backdrop-blur-xl relative z-10">
          <div className="relative flex items-center">
            <input 
              type="text" 
              placeholder="Ask anything..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full h-14 pl-6 pr-14 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white transition-all shadow-inner"
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="absolute right-2 w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white hover:bg-primary/90 disabled:opacity-50 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="flex gap-2">
          <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.4 }} className="w-3 h-3 bg-primary rounded-full" />
          <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.4, delay: 0.2 }} className="w-3 h-3 bg-primary rounded-full" />
          <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.4, delay: 0.4 }} className="w-3 h-3 bg-primary rounded-full" />
        </div>
      </div>
    }>
      <ChatContent />
    </Suspense>
  );
}
