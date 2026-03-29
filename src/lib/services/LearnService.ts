export interface Lesson {
  id: string;
  title: string;
  content: string[]; // Slides or paragraphs
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  questions: Question[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  durationMinutes: number;
  category: string;
  lessons: Lesson[];
  quiz: Quiz;
}

export interface UserProgress {
  userId: string;
  completedModules: string[]; // Module IDs
  scores: Record<string, number>; // moduleId -> score (0-100)
  streakDays: number;
  lastActive: string | null;
  xp: number;
}

const MOCK_MODULES: Module[] = [
  {
    id: "m_basics",
    title: "Budgeting Basics",
    description: "Learn the core 50/30/20 rule to master your cash flow.",
    difficulty: "Beginner",
    durationMinutes: 15,
    category: "budgeting",
    lessons: [
      {
        id: "l_basics_1",
        title: "The 50/30/20 Rule",
        content: [
          "Budgeting doesn't have to be complicated. The easiest and most popular method is the **50/30/20 rule**.",
          "This rule divides your after-tax income into three main categories: Needs, Wants, and Savings.",
          "Let's break down each category so you can start organizing your finances."
        ]
      },
      {
        id: "l_basics_2",
        title: "Defining Your Needs (50%)",
        content: [
          "**Needs** are the essentials you simply must pay to survive.",
          "This includes rent/mortgage, utility bills, groceries, and basic transportation.",
          "If your needs consume more than 50% of your income, you might need to find ways to downsize or increase your earning potential."
        ]
      },
      {
        id: "l_basics_3",
        title: "Wants & Savings (30% / 20%)",
        content: [
          "**Wants (30%)** are the fun things: dining out, vacations, subscriptions, and hobbies.",
          "**Savings (20%)** are investments into your future: emergency funds, paying off debt, and retirement investing.",
          "Always pay your 'Savings' bucket first before touching your 'Wants'!"
        ]
      }
    ],
    quiz: {
      id: "q_basics",
      questions: [
        {
          id: "q_basics_1",
          text: "According to the 50/30/20 rule, what percentage of your income should go towards savings and investments?",
          options: ["50%", "30%", "20%", "10%"],
          correctIndex: 2,
          explanation: "The 50/30/20 rule dictates that 20% of your income should be allocated to savings, investments, or debt reduction."
        },
        {
          id: "q_basics_2",
          text: "Which of the following falls under the 'Needs' (50%) category?",
          options: ["Netflix Subscription", "Groceries", "A new video game", "Vacation fund"],
          correctIndex: 1,
          explanation: "Groceries are essential for survival and therefore fall under the 50% Needs category."
        },
        {
          id: "q_basics_3",
          text: "Which bucket should you pay yourself first into, before overspending on wants?",
          options: ["Entertainment", "Emergency savings / investments", "Shopping", "Subscriptions"],
          correctIndex: 1,
          explanation: "Pay your future self first into savings or debt payoff before expanding wants."
        }
      ]
    }
  },
  {
    id: "m_emergency",
    title: "The Emergency Fund",
    description: "Why you need 6 months of expenses, and how to auto-save it.",
    difficulty: "Beginner",
    durationMinutes: 10,
    category: "savings",
    lessons: [
      {
        id: "l_emerg_1",
        title: "What is an Emergency Fund?",
        content: [
          "An emergency fund is a stash of money set aside to cover the financial surprises life throws your way.",
          "These unexpected events can be stressful and costly: Job loss, medical emergencies, or sudden car repairs.",
          "Having a safety net prevents you from relying on high-interest credit cards."
        ]
      },
      {
        id: "l_emerg_2",
        title: "How much do you need?",
        content: [
          "Most financial experts recommend saving enough to cover **3 to 6 months of living expenses**.",
          "If your monthly 'Needs' total ₹30,000, your target emergency fund should be between ₹90,000 and ₹180,000.",
          "It's best to keep this money in a High-Yield Savings Account so it remains easily accessible but earns some interest."
        ]
      }
    ],
    quiz: {
      id: "q_emerg",
      questions: [
        {
          id: "q_emerg_1",
          text: "How many months of expenses should a standard emergency fund cover?",
          options: ["1 month", "3 to 6 months", "12 months", "It doesn't matter"],
          correctIndex: 1,
          explanation: "Financial experts recommend 3 to 6 months of living expenses for a solid emergency buffer."
        },
        {
          id: "q_emerg_2",
          text: "Where should you usually keep an emergency fund?",
          options: ["Meme stocks", "High-yield savings / liquid account", "Locked real estate only", "Cash under a mattress only"],
          correctIndex: 1,
          explanation: "Keep it liquid and safe — a high-yield savings account is a common choice."
        },
        {
          id: "q_emerg_3",
          text: "What is the FIRST step before investing aggressively?",
          options: ["Buy luxury items", "Build a small emergency buffer", "Max credit cards", "Ignore monthly bills"],
          correctIndex: 1,
          explanation: "A cash buffer stops you from selling investments or using debt when life surprises you."
        }
      ]
    }
  },
  {
    id: "m_investing",
    title: "Intro to Compound Interest",
    description: "Discover how your money can make money while you sleep.",
    difficulty: "Intermediate",
    durationMinutes: 20,
    category: "investing",
    lessons: [
      {
        id: "l_inv_1",
        title: "The Eighth Wonder",
        content: [
          "Albert Einstein supposedly called compound interest 'the eighth wonder of the world'.",
          "Compound interest is the interest on savings calculated on both the initial principal and the accumulated interest from previous periods.",
          "In short: Your money makes money, and then that new money makes even more money."
        ]
      }
    ],
    quiz: {
      id: "q_inv",
      questions: [
        {
          id: "q_inv_1",
          text: "What makes compound interest so powerful over long periods?",
          options: ["The interest rate frequently increases.", "It eliminates market risk.", "You earn interest on your past interest.", "Taxes are completely avoided."],
          correctIndex: 2,
          explanation: "Compound interest allows your accumulated interest to generate its own interest, fueling exponential growth."
        },
        {
          id: "q_inv_2",
          text: "Starting earlier helps MOST because:",
          options: ["Markets always go up every year", "Time lets compounding work across more cycles", "You avoid taxes entirely", "Inflation disappears"],
          correctIndex: 1,
          explanation: "More years in the market usually means more contribution months and more compounding."
        },
        {
          id: "q_inv_3",
          text: "A diversified index-style approach mainly reduces:",
          options: ["All risk to zero", "Single-stock concentration risk", "The need to earn income", "Tax filing requirements"],
          correctIndex: 1,
          explanation: "Broad diversification limits how much one company can hurt your outcomes."
        }
      ]
    }
  }
];

export class LearnService {
  static getModules(): Module[] {
    return MOCK_MODULES;
  }

  static getModuleById(id: string): Module | undefined {
    return MOCK_MODULES.find(m => m.id === id);
  }

  static getUserProgress(userId: string): UserProgress {
    // If running on modern browsers, check localStorage. Overwise mock.
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(`progress_${userId}`);
      if (stored) {
        return JSON.parse(stored);
      }
    }
    
    // Default initial progress
    return {
      userId,
      completedModules: [],
      scores: {},
      streakDays: 1,
      lastActive: new Date().toISOString(),
      xp: 0
    };
  }

  static saveUserProgress(progress: UserProgress) {
    if (typeof window !== "undefined") {
      progress.lastActive = new Date().toISOString();
      localStorage.setItem(`progress_${progress.userId}`, JSON.stringify(progress));
    }
  }

  static completeModule(userId: string, moduleId: string, score: number) {
    const progress = this.getUserProgress(userId);
    
    // Add to completed if not already there
    if (!progress.completedModules.includes(moduleId)) {
      progress.completedModules.push(moduleId);
      progress.xp += 50; // Award base XP for completion
    }
    
    // Update score if it's a new high score
    const existingScore = progress.scores[moduleId] || 0;
    if (score > existingScore) {
      progress.scores[moduleId] = score;
      progress.xp += (score - existingScore); // Award extra XP for better score
    }

    // Update streak logic (simplified for mockup)
    const today = new Date().toDateString();
    const last = progress.lastActive ? new Date(progress.lastActive).toDateString() : "";
    if (today !== last) {
      progress.streakDays += 1;
    }

    this.saveUserProgress(progress);
    return progress;
  }
}
