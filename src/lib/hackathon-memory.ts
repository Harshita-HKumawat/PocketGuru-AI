export type MemoryTx = {
  id: string;
  clerkId: string;
  title: string;
  amount: number;
  type: string;
  category: string;
  date: string;
};

export type MemoryGoal = {
  id: string;
  clerkId: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string | null;
  createdAt: string;
};

const transactions: MemoryTx[] = [];
const goalsMem: MemoryGoal[] = [];
let idCounter = 1;

function genId() {
  return `mem_${Date.now()}_${idCounter++}`;
}

export const hackathonMemory = {
  listTransactions(clerkId: string) {
    return transactions
      .filter((t) => t.clerkId === clerkId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },
  addTransaction(
    clerkId: string,
    row: Omit<MemoryTx, "id" | "clerkId">
  ): MemoryTx {
    const t: MemoryTx = {
      id: genId(),
      clerkId,
      ...row,
    };
    transactions.push(t);
    return t;
  },
  listGoals(clerkId: string) {
    return goalsMem
      .filter((g) => g.clerkId === clerkId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  addGoal(
    clerkId: string,
    row: {
      title: string;
      targetAmount: number;
      deadline: string | null;
    }
  ): MemoryGoal {
    const g: MemoryGoal = {
      id: genId(),
      clerkId,
      title: row.title,
      targetAmount: row.targetAmount,
      currentAmount: 0,
      deadline: row.deadline,
      createdAt: new Date().toISOString(),
    };
    goalsMem.push(g);
    return g;
  },
};
