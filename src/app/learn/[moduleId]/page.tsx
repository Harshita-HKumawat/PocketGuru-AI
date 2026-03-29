"use client";

import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect } from "react";
import { LearnService, Module, Lesson, Quiz } from "@/lib/services/LearnService";
import { ArrowLeft, BookOpen, BrainCircuit, CheckCircle2, ChevronLeft, ChevronRight, GraduationCap, Link2, Sparkles, X, Target, Trophy } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function ModulePage({ params }: { params: Promise<{ moduleId: string }> }) {
  const resolvedParams = React.use(params);
  const moduleId = resolvedParams.moduleId;
  
  const router = useRouter();
  const { user } = useAuth();
  const [moduleData, setModuleData] = useState<Module | null>(null);
  
  // Tabs: 'lesson' | 'quiz'
  const [activeTab, setActiveTab] = useState<'lesson' | 'quiz'>('lesson');
  
  // Lesson State
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  
  // Quiz State
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // AI Assistant State
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);

  useEffect(() => {
    const data = LearnService.getModuleById(moduleId);
    if (data) setModuleData(data);
  }, [moduleId]);

  if (!moduleData) return <div className="p-8 text-center text-white animation-pulse">Loading Module Database...</div>;

  const currentLesson = moduleData.lessons[currentSlideIndex];
  const lessonProgress = ((currentSlideIndex + 1) / moduleData.lessons.length) * 100;

  const currentQuestion = moduleData.quiz.questions[quizIndex];
  const quizProgress = ((quizIndex + 1) / moduleData.quiz.questions.length) * 100;

  // Simulate LLM Call
  const triggerAiHelper = (type: 'lesson' | 'quiz') => {
    setIsAiLoading(true);
    setAiMessage(null);
    
    setTimeout(() => {
      let msg = "";
      if (type === 'lesson') {
        msg = `AI Simplified: Focus on this key idea—${currentLesson.content[0].slice(0, 50)}... Basically, don't overthink it. Break your money into manageable buckets starting today.`;
      } else {
        msg = `AI Hint: Look closely at option ${currentQuestion.correctIndex === 0 ? 'A' : currentQuestion.correctIndex === 1 ? 'B' : currentQuestion.correctIndex === 2 ? 'C' : 'D'}. Think about the specific percentages mentioned in the curriculum!`;
      }
      setAiMessage(msg);
      setIsAiLoading(false);
    }, 1500);
  };

  const handleNextLesson = () => {
    if (currentSlideIndex < moduleData.lessons.length - 1) {
      setCurrentSlideIndex(s => s + 1);
      setAiMessage(null);
    } else {
      setActiveTab('quiz');
    }
  };

  const handlePrevLesson = () => {
    if (currentSlideIndex > 0) setCurrentSlideIndex(s => s - 1);
    setAiMessage(null);
  };

  // Quiz Logic
  const submitAnswer = (index: number) => {
    if (isAnswerRevealed) return;
    setSelectedAnswer(index);
    setIsAnswerRevealed(true);
    
    if (index === currentQuestion.correctIndex) {
      setQuizScore(s => s + 1);
    }
  };

  const nextQuizSlide = () => {
    if (quizIndex < moduleData.quiz.questions.length - 1) {
      setQuizIndex(q => q + 1);
      setSelectedAnswer(null);
      setIsAnswerRevealed(false);
      setAiMessage(null);
    } else {
      // Finish Quiz & Save Progression
      const finalScorePercentage = Math.round(((quizScore + (selectedAnswer === currentQuestion.correctIndex ? 1 : 0)) / moduleData.quiz.questions.length) * 100);
      if (user) {
        LearnService.completeModule(user.email || user.name, moduleData.id, finalScorePercentage);
      }
      setQuizFinished(true);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-24 max-w-5xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Link href="/learn" className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-white transition-colors w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <div className="glass-card p-6 rounded-3xl border border-white/5 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-orange-500/20 to-purple-500/10 blur-[80px] rounded-full z-0"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest",
                  moduleData.difficulty === "Beginner" ? "bg-green-500/10 text-green-400" :
                  moduleData.difficulty === "Intermediate" ? "bg-yellow-500/10 text-yellow-400" :
                  "bg-red-500/10 text-red-400"
              )}>{moduleData.difficulty} Phase</span>
              <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> {moduleData.lessons.length} Lessons
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-white mb-1 tracking-tight">{moduleData.title}</h1>
            <p className="text-sm text-gray-400 max-w-lg leading-relaxed">{moduleData.description}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      {!quizFinished && (
        <div className="flex bg-black/40 border border-white/10 rounded-2xl p-1 w-full max-w-md">
          <button 
            onClick={() => setActiveTab('lesson')}
            className={cn("flex-1 py-3 text-sm font-bold rounded-xl transition-all", activeTab === 'lesson' ? "bg-white/10 text-white shadow-md" : "text-muted-foreground hover:text-white")}
          >
            Curriculum
          </button>
          <button 
            onClick={() => setActiveTab('quiz')}
            className={cn("flex-1 py-3 text-sm font-bold rounded-xl transition-all", activeTab === 'quiz' ? "bg-gradient-to-r from-orange-500 to-green-500 text-white shadow-lg" : "text-muted-foreground hover:text-white")}
          >
            Terminal Quiz
          </button>
        </div>
      )}

      {/* ----------------- LESSON ENGINE ----------------- */}
      {activeTab === 'lesson' && !quizFinished && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass p-8 rounded-3xl border border-white/5 relative overflow-hidden min-h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <span className="text-xs font-bold text-muted-foreground tracking-widest uppercase">
                Step {currentSlideIndex + 1} of {moduleData.lessons.length}
              </span>
              <div className="w-1/2 h-2 bg-black/40 rounded-full overflow-hidden border border-white/5">
                <motion.div animate={{ width: `${lessonProgress}%` }} className="h-full bg-gradient-to-r from-orange-400 to-green-500 rounded-full" />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div 
                key={currentSlideIndex}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="flex-1"
              >
                <h2 className="text-2xl font-bold text-white mb-6 leading-tight">{currentLesson.title}</h2>
                <div className="space-y-4">
                  {currentLesson.content.map((paragraph, i) => (
                    <p key={i} className="text-[15px] text-gray-300 leading-relaxed font-medium">
                      {paragraph.split('**').map((part, idx) => 
                        idx % 2 !== 0 ? <span key={idx} className="text-white font-bold bg-white/5 px-1 py-0.5 rounded">{part}</span> : part
                      )}
                    </p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between items-center mt-12 pt-6 border-t border-white/10">
              <button 
                onClick={handlePrevLesson} disabled={currentSlideIndex === 0}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white disabled:opacity-30 border border-white/10 hover:bg-white/5 transition-all"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <button 
                onClick={handleNextLesson}
                className="flex items-center gap-2 px-8 py-2.5 rounded-xl font-bold text-sm text-black bg-white hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                {currentSlideIndex === moduleData.lessons.length - 1 ? 'Start Quiz' : 'Next Step'} <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-4">
            {/* AI Assistant Card */}
            <div className="glass-card p-6 rounded-3xl border border-orange-500/20 bg-orange-500/5 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 blur-2xl rounded-full"></div>
               <div className="relative z-10 flex flex-col items-center text-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-400 to-green-500 p-[1px] flex-shrink-0">
                    <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                      <BrainCircuit className="w-6 h-6 text-white" />
                    </div>
                 </div>
                 <h3 className="font-bold text-white">Confused?</h3>
                 <p className="text-xs text-muted-foreground leading-relaxed">Let the Neural Engine simplify this slide for you.</p>
                 <button 
                   onClick={() => triggerAiHelper('lesson')}
                   disabled={isAiLoading || aiMessage !== null}
                   className="mt-2 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-orange-500/10 text-orange-400 font-bold text-xs border border-orange-500/20 hover:bg-orange-500/20 transition-all disabled:opacity-50"
                 >
                   <Sparkles className="w-3.5 h-3.5" /> {isAiLoading ? "Analyzing..." : "Explain This Topic"}
                 </button>
                 
                 <AnimatePresence>
                   {aiMessage && (
                     <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="w-full text-left mt-4 p-4 rounded-xl bg-black/40 border border-white/10 relative">
                       <button onClick={() => setAiMessage(null)} className="absolute top-2 right-2 text-muted-foreground hover:text-white"><X className="w-3 h-3"/></button>
                       <p className="text-[13px] text-gray-200 italic font-medium leading-relaxed pr-4">"{aiMessage}"</p>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* ----------------- QUIZ ENGINE ----------------- */}
      {activeTab === 'quiz' && !quizFinished && (
        <div className="max-w-3xl mx-auto glass p-8 rounded-3xl border border-white/10 relative overflow-hidden">
           <div className="absolute -left-20 -top-20 w-64 h-64 bg-green-500/10 blur-[80px] rounded-full z-0"></div>
           
           <div className="relative z-10">
              <div className="flex justify-between items-center mb-10">
                <span className="text-sm font-bold text-green-400 uppercase tracking-widest flex items-center gap-2"><Target className="w-4 h-4"/> Question {quizIndex + 1} of {moduleData.quiz.questions.length}</span>
                <button onClick={() => triggerAiHelper('quiz')} disabled={isAiLoading || !!aiMessage} className="text-xs font-bold text-orange-400 border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 rounded-full flex items-center gap-1.5 disabled:opacity-50 hover:bg-orange-500/20"><Sparkles className="w-3 h-3"/> AI Hint</button>
              </div>

              {aiMessage && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl relative">
                   <button onClick={() => setAiMessage(null)} className="absolute top-2 right-2"><X className="w-4 h-4 text-orange-400"/></button>
                   <p className="text-sm font-medium text-orange-200">{aiMessage}</p>
                </motion.div>
              )}

              <h2 className="text-2xl font-extrabold text-white mb-8 leading-snug">{currentQuestion.text}</h2>

              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedAnswer === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const showCorrectness = isAnswerRevealed;
                  
                  let borderClass = "border-white/10 hover:border-white/30 hover:bg-white/5";
                  let bgClass = "bg-white/5";
                  
                  if (showCorrectness) {
                    if (isCorrect) {
                      borderClass = "border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]";
                      bgClass = "bg-green-500/10";
                    } else if (isSelected) {
                      borderClass = "border-red-500/50";
                      bgClass = "bg-red-500/10 text-red-100";
                    } else {
                      borderClass = "border-white/5 opacity-50";
                    }
                  } else if (isSelected) {
                     borderClass = "border-primary shadow-lg";
                     bgClass = "bg-primary/20";
                  }

                  return (
                    <button 
                      key={idx}
                      disabled={isAnswerRevealed}
                      onClick={() => submitAnswer(idx)}
                      className={cn(
                        "w-full p-5 rounded-2xl flex items-center justify-between transition-all text-left border",
                        borderClass, bgClass
                      )}
                    >
                      <span className="font-semibold text-[15px]">{option}</span>
                      {showCorrectness && isCorrect && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                      {showCorrectness && isSelected && !isCorrect && <X className="w-5 h-5 text-red-400" />}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {isAnswerRevealed && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "mt-8 p-5 rounded-2xl border flex flex-col md:flex-row gap-6 items-center justify-between",
                      selectedAnswer === currentQuestion.correctIndex ? "bg-green-500/10 border-green-500/20" : "bg-red-500/10 border-red-500/20"
                    )}
                  >
                    <div>
                      <h4 className={cn("font-bold mb-1", selectedAnswer === currentQuestion.correctIndex ? "text-green-400" : "text-red-400")}>
                        {selectedAnswer === currentQuestion.correctIndex ? "Excellent!" : "Not quite right."}
                      </h4>
                      <p className="text-sm text-gray-300 font-medium leading-relaxed">{currentQuestion.explanation}</p>
                    </div>
                    
                    <button onClick={nextQuizSlide} className="shrink-0 px-8 py-3 rounded-xl font-bold text-black bg-white hover:bg-gray-200 shadow-xl transition-all w-full md:w-auto">
                      {quizIndex === moduleData.quiz.questions.length - 1 ? "Finish Module" : "Next Question"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
           </div>
        </div>
      )}

      {/* ----------------- FINAL REWARD SCREEN ----------------- */}
      {quizFinished && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto glass-card flex flex-col items-center justify-center p-12 rounded-[40px] border border-white/10 relative overflow-hidden text-center shadow-2xl mt-12">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-orange-500/30 to-green-500/30 blur-[100px] rounded-full z-0"></div>
          
          <div className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-1 mb-8 shadow-[0_0_40px_rgba(245,158,11,0.5)]">
            <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
              <Trophy className="w-12 h-12 text-yellow-400" />
            </div>
          </div>

          <h2 className="text-4xl font-black text-white mb-2 relative z-10 tracking-tight">Module Conquered!</h2>
          <p className="text-lg text-gray-300 mb-8 relative z-10">You've successfully completed the <strong>{moduleData.title}</strong> masterclass.</p>

          <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-10 relative z-10">
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center">
              <span className="text-sm text-muted-foreground uppercase tracking-widest font-bold mb-1">Score</span>
              <span className="text-3xl font-black text-white">{Math.round((quizScore / moduleData.quiz.questions.length) * 100)}%</span>
            </div>
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex flex-col items-center justify-center">
              <span className="text-sm text-yellow-500/70 uppercase tracking-widest font-bold mb-1">Earned</span>
              <span className="text-3xl font-black text-yellow-400">+50 XP</span>
            </div>
          </div>

          <Link href="/learn" className="relative z-10 px-10 py-4 border border-white/20 rounded-xl font-bold text-white bg-black/50 hover:bg-white/10 backdrop-blur-md transition-all shadow-xl">
            Return to Academy
          </Link>
        </motion.div>
      )}

    </motion.div>
  );
}
