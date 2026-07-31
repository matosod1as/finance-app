import { supabase } from '../lib/supabase';
import type {
  CategoryTotal,
  MonthSummary,
  MonthlyTrendPoint,
  NewTransaction,
  Transaction,
  TransactionType,
} from '../types';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

function monthRange(year: number, month: number) {
  const start = `${year}-${pad(month)}-01`;
  const nextYear = month === 12 ? year + 1 : year;
  const nextMonth = month === 12 ? 1 : month + 1;
  const end = `${nextYear}-${pad(nextMonth)}-01`;
  return { start, end };
}

function shiftMonth(year: number, month: number, offset: number) {
  const total = year * 12 + (month - 1) + offset;
  return { year: Math.floor(total / 12), month: (total % 12) + 1 };
}

function sumByCategory(rows: { category: string; amount: number }[]): CategoryTotal[] {
  const totals = new Map<string, number>();
  for (const row of rows) {
    totals.set(row.category, (totals.get(row.category) ?? 0) + Number(row.amount));
  }
  return Array.from(totals, ([category, total]) => ({ category, total })).sort((a, b) => b.total - a.total);
}

export async function addTransaction(tx: NewTransaction): Promise<string> {
  const { data, error } = await supabase
    .from('transactions')
    .insert({
      type: tx.type,
      amount: tx.amount,
      category: tx.category,
      description: tx.description,
      date: tx.date,
    })
    .select('id')
    .single();
  if (error) throw error;
  return data.id;
}

export async function updateTransaction(id: string, tx: NewTransaction): Promise<void> {
  const { error } = await supabase
    .from('transactions')
    .update({
      type: tx.type,
      amount: tx.amount,
      category: tx.category,
      description: tx.description,
      date: tx.date,
    })
    .eq('id', id);
  if (error) throw error;
}

export async function deleteTransaction(id: string): Promise<void> {
  const { error } = await supabase.from('transactions').delete().eq('id', id);
  if (error) throw error;
}

export async function getTransactionById(id: string): Promise<Transaction | null> {
  const { data, error } = await supabase.from('transactions').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data ?? null;
}

export async function getTransactionsByMonth(year: number, month: number): Promise<Transaction[]> {
  const { start, end } = monthRange(year, month);
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .gte('date', start)
    .lt('date', end)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getSummaryByMonth(year: number, month: number): Promise<MonthSummary> {
  const { start, end } = monthRange(year, month);
  const { data, error } = await supabase
    .from('transactions')
    .select('type, amount')
    .gte('date', start)
    .lt('date', end);
  if (error) throw error;
  const rows = data ?? [];
  const income = rows.filter((r) => r.type === 'income').reduce((s, r) => s + Number(r.amount), 0);
  const expense = rows.filter((r) => r.type === 'expense').reduce((s, r) => s + Number(r.amount), 0);
  return { income, expense, balance: income - expense };
}

export async function getCategoryTotals(
  year: number,
  month: number,
  type: TransactionType
): Promise<CategoryTotal[]> {
  const { start, end } = monthRange(year, month);
  const { data, error } = await supabase
    .from('transactions')
    .select('category, amount')
    .gte('date', start)
    .lt('date', end)
    .eq('type', type);
  if (error) throw error;
  return sumByCategory(data ?? []);
}

export async function getMonthlyTrend(
  year: number,
  month: number,
  months: number
): Promise<MonthlyTrendPoint[]> {
  const rangeStartPoint = shiftMonth(year, month, -(months - 1));
  const { start: rangeStart } = monthRange(rangeStartPoint.year, rangeStartPoint.month);
  const { end: rangeEnd } = monthRange(year, month);

  const { data, error } = await supabase
    .from('transactions')
    .select('type, amount, date')
    .gte('date', rangeStart)
    .lt('date', rangeEnd);
  if (error) throw error;
  const rows = data ?? [];

  const points: MonthlyTrendPoint[] = [];
  for (let i = 0; i < months; i++) {
    const point = shiftMonth(rangeStartPoint.year, rangeStartPoint.month, i);
    const { start: pStart, end: pEnd } = monthRange(point.year, point.month);
    const pointRows = rows.filter((r) => r.date >= pStart && r.date < pEnd);
    const income = pointRows.filter((r) => r.type === 'income').reduce((s, r) => s + Number(r.amount), 0);
    const expense = pointRows.filter((r) => r.type === 'expense').reduce((s, r) => s + Number(r.amount), 0);
    points.push({ year: point.year, month: point.month, income, expense });
  }
  return points;
}

export async function getCategoryTotalsForRange(
  year: number,
  month: number,
  months: number,
  type: TransactionType
): Promise<CategoryTotal[]> {
  const rangeStartPoint = shiftMonth(year, month, -(months - 1));
  const { start: rangeStart } = monthRange(rangeStartPoint.year, rangeStartPoint.month);
  const { end: rangeEnd } = monthRange(year, month);

  const { data, error } = await supabase
    .from('transactions')
    .select('category, amount')
    .gte('date', rangeStart)
    .lt('date', rangeEnd)
    .eq('type', type);
  if (error) throw error;
  return sumByCategory(data ?? []);
}
