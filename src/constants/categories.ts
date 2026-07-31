export interface Category {
  name: string;
  icon: string;
  color: string;
}

export const EXPENSE_CATEGORIES: Category[] = [
  { name: 'Alimentação', icon: 'restaurant', color: '#D98F6F' },
  { name: 'Transporte', icon: 'car', color: '#7C93B0' },
  { name: 'Moradia', icon: 'home', color: '#8B7FC9' },
  { name: 'Lazer', icon: 'game-controller', color: '#D98BAA' },
  { name: 'Saúde', icon: 'medkit', color: '#7FA968' },
  { name: 'Educação', icon: 'school', color: '#C9A227' },
  { name: 'Outros', icon: 'ellipsis-horizontal', color: '#9C8F81' },
];

export const INCOME_CATEGORIES: Category[] = [
  { name: 'Salário', icon: 'cash', color: '#7A9B5C' },
  { name: 'Freelance', icon: 'briefcase', color: '#5C9B8C' },
  { name: 'Investimentos', icon: 'trending-up', color: '#C9A24A' },
  { name: 'Outros', icon: 'ellipsis-horizontal', color: '#9C8F81' },
];

export function getCategoryInfo(name: string, type: 'income' | 'expense'): Category {
  const list = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return list.find((c) => c.name === name) ?? { name, icon: 'ellipsis-horizontal', color: '#9C8F81' };
}
