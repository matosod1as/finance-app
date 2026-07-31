import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CategoryChart } from '../../src/components/CategoryChart';
import { TrendChart } from '../../src/components/TrendChart';
import { getCategoryTotalsForRange, getMonthlyTrend } from '../../src/db/transactions';
import { useResponsive } from '../../src/hooks/useResponsive';
import { useWebRefocus } from '../../src/hooks/useWebRefocus';
import { useTheme } from '../../src/theme/ThemeContext';
import { cardShadow } from '../../src/theme/shadow';
import type { CategoryTotal, MonthlyTrendPoint } from '../../src/types';
import { getBalanceMessage } from '../../src/utils/microcopy';

const RANGE_MONTHS = 6;

export default function ReportsScreen() {
  const { colors, radius } = useTheme();
  const { isWideWeb } = useResponsive();
  const now = new Date();
  const [trend, setTrend] = useState<MonthlyTrendPoint[]>([]);
  const [categoryTotals, setCategoryTotals] = useState<CategoryTotal[]>([]);

  const load = useCallback(async () => {
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const [t, c] = await Promise.all([
      getMonthlyTrend(year, month, RANGE_MONTHS),
      getCategoryTotalsForRange(year, month, RANGE_MONTHS, 'expense'),
    ]);
    setTrend(t);
    setCategoryTotals(c);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  useWebRefocus(load);

  const totalIncome = trend.reduce((sum, p) => sum + p.income, 0);
  const totalExpense = trend.reduce((sum, p) => sum + p.expense, 0);
  const monthsWithData = trend.filter((p) => p.income > 0 || p.expense > 0).length || 1;
  const avgBalance = (totalIncome - totalExpense) / monthsWithData;
  const message = getBalanceMessage(totalIncome, totalExpense, avgBalance);

  const trendCard = (
    <View style={styles.column}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Últimos 6 meses</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderRadius: radius.xl }, cardShadow(colors.shadowColor)]}>
        <TrendChart data={trend} />
        <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
      </View>
    </View>
  );

  const categoryCard = (
    <View style={styles.column}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Categorias que mais pesaram</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderRadius: radius.xl }, cardShadow(colors.shadowColor)]}>
        <CategoryChart data={categoryTotals} type="expense" />
      </View>
    </View>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      {isWideWeb ? (
        <View style={styles.row}>
          {trendCard}
          {categoryCard}
        </View>
      ) : (
        <>
          {trendCard}
          {categoryCard}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  row: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
  sectionTitle: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  card: {
    padding: 20,
    marginBottom: 8,
  },
  message: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 20,
  },
});
