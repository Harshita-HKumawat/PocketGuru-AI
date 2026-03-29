export interface Transaction {
  amount: number;
  category: string;
  date: string;
  title: string;
}

export interface UserFinancialData {
  name: string;
  monthlyIncome: number;
  currentBalance: number;
  transactions: Transaction[];
}
