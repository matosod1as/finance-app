export interface Palette {
  background: string;
  card: string;
  cardIncome: string;
  cardExpense: string;
  cardNeutral: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentText: string;
  income: string;
  expense: string;
  border: string;
  trackBackground: string;
  shadowColor: string;
  sidebarBackground: string;
  sidebarActive: string;
}

export const lightPalette: Palette = {
  background: '#FDF8F3',
  card: '#FBEAF0',
  cardIncome: '#EAF3DE',
  cardExpense: '#FAECE7',
  cardNeutral: '#EEEDFE',
  textPrimary: '#5C4B3E',
  textSecondary: '#8A7A6D',
  textMuted: '#B3A79C',
  accent: '#E29578',
  accentText: '#FFFFFF',
  income: '#7A9B5C',
  expense: '#C97B63',
  border: '#F0E4DC',
  trackBackground: '#F3E9E2',
  shadowColor: '#B89A85',
  sidebarBackground: '#FFFFFF',
  sidebarActive: '#FBEAF0',
};

export const darkPalette: Palette = {
  background: '#2A2220',
  card: '#3A2E30',
  cardIncome: '#2F3628',
  cardExpense: '#3D2E2A',
  cardNeutral: '#2F2A3B',
  textPrimary: '#F3E9DE',
  textSecondary: '#C7B8AB',
  textMuted: '#96887C',
  accent: '#E8A87C',
  accentText: '#2A2220',
  income: '#9CC282',
  expense: '#E0A08A',
  border: '#4A3C3A',
  trackBackground: '#40332F',
  shadowColor: '#000000',
  sidebarBackground: '#241D1B',
  sidebarActive: '#3A2E30',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
};
