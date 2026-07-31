import { supabase } from '../lib/supabase';
import type { Budget } from '../types';

export async function getBudgets(): Promise<Budget[]> {
  const { data, error } = await supabase.from('budgets').select('*').order('category');
  if (error) throw error;
  return data ?? [];
}

export async function setBudget(category: string, monthlyLimit: number): Promise<void> {
  const { error } = await supabase
    .from('budgets')
    .upsert({ category, monthly_limit: monthlyLimit }, { onConflict: 'user_id,category' });
  if (error) throw error;
}

export async function removeBudget(category: string): Promise<void> {
  const { error } = await supabase.from('budgets').delete().eq('category', category);
  if (error) throw error;
}
