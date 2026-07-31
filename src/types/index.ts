export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string; // ISO date string (YYYY-MM-DD)
  created_at: string;
}

export interface NewTransaction {
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface MonthSummary {
  income: number;
  expense: number;
  balance: number;
}

export interface CategoryTotal {
  category: string;
  total: number;
}

export interface Budget {
  category: string;
  monthly_limit: number;
}

export interface MonthlyTrendPoint {
  year: number;
  month: number;
  income: number;
  expense: number;
}
