export function getBalanceMessage(income: number, expense: number, balance: number): string {
  if (income === 0 && expense === 0) {
    return 'Ainda não há nada por aqui esse mês';
  }
  if (balance > 0) {
    return 'Você está indo bem esse mês';
  }
  if (balance === 0) {
    return 'Esse mês fechou certinho, nem para mais nem para menos';
  }
  return 'Esse mês pediu um pouco mais de atenção, sem problemas';
}

export function getTopCategoryMessage(category: string): string {
  return `Boa parte foi para ${category} esse mês`;
}

export function getBudgetMessage(category: string, spent: number, limit: number): string {
  if (spent > limit) {
    return `Esse mês ${category.toLowerCase()} passou um pouco do combinado, sem problemas`;
  }
  if (spent >= limit * 0.8) {
    return 'Está quase no limite, vale ficar de olho';
  }
  return 'Tudo tranquilo por aqui';
}
