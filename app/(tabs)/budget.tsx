import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EXPENSE_CATEGORIES } from '../../src/constants/categories';
import { getBudgets } from '../../src/db/budgets';
import { getCategoryTotals } from '../../src/db/transactions';
import { useResponsive } from '../../src/hooks/useResponsive';
import { useWebRefocus } from '../../src/hooks/useWebRefocus';
import { useTheme } from '../../src/theme/ThemeContext';
import { cardShadow } from '../../src/theme/shadow';
import type { Budget, CategoryTotal } from '../../src/types';
import { formatCurrency } from '../../src/utils/format';
import { getBudgetMessage } from '../../src/utils/microcopy';

export default function BudgetScreen() {
  const router = useRouter();
  const { colors, radius } = useTheme();
  const { isWideWeb } = useResponsive();
  const now = new Date();
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [spentByCategory, setSpentByCategory] = useState<CategoryTotal[]>([]);

  const load = useCallback(async () => {
    const [b, totals] = await Promise.all([
      getBudgets(),
      getCategoryTotals(now.getFullYear(), now.getMonth() + 1, 'expense'),
    ]);
    setBudgets(b);
    setSpentByCategory(totals);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  useWebRefocus(load);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.intro, { color: colors.textSecondary }]}>
        Defina um combinado mensal por categoria, sem pressão — é só um jeito de se organizar.
      </Text>

      <View style={isWideWeb && styles.grid}>
      {EXPENSE_CATEGORIES.map((c) => {
        const budget = budgets.find((b) => b.category === c.name);
        const spent = spentByCategory.find((s) => s.category === c.name)?.total ?? 0;
        const hasLimit = !!budget;
        const pct = hasLimit ? Math.min((spent / budget.monthly_limit) * 100, 100) : 0;

        return (
          <Pressable
            key={c.name}
            style={[
              styles.card,
              { backgroundColor: colors.card, borderRadius: radius.xl },
              cardShadow(colors.shadowColor),
              isWideWeb && styles.gridItem,
            ]}
            onPress={() => router.push({ pathname: '/budget-form', params: { category: c.name } })}
          >
            <View style={styles.header}>
              <View style={[styles.iconWrap, { backgroundColor: c.color + '30' }]}>
                <Ionicons name={c.icon as any} size={18} color={c.color} />
              </View>
              <Text style={[styles.categoryName, { color: colors.textPrimary }]}>{c.name}</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </View>

            {hasLimit ? (
              <>
                <View style={[styles.track, { backgroundColor: colors.trackBackground, borderRadius: radius.sm }]}>
                  <View
                    style={[
                      styles.fill,
                      { width: `${pct}%`, backgroundColor: c.color, borderRadius: radius.sm },
                    ]}
                  />
                </View>
                <View style={styles.footerRow}>
                  <Text style={[styles.amountText, { color: colors.textSecondary }]}>
                    {formatCurrency(spent)} de {formatCurrency(budget.monthly_limit)}
                  </Text>
                </View>
                <Text style={[styles.message, { color: colors.textSecondary }]}>
                  {getBudgetMessage(c.name, spent, budget.monthly_limit)}
                </Text>
              </>
            ) : (
              <Text style={[styles.noLimit, { color: colors.textMuted }]}>
                {spent > 0 ? `${formatCurrency(spent)} gastos, sem limite definido` : 'Ainda sem limite definido'}
              </Text>
            )}
          </Pressable>
        );
      })}
      </View>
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
  intro: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 14,
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  gridItem: {
    width: '48%',
  },
  card: {
    padding: 18,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryName: {
    flex: 1,
    fontFamily: 'Nunito_700Bold',
    fontSize: 15,
  },
  track: {
    height: 10,
    overflow: 'hidden',
  },
  fill: {
    height: 10,
  },
  footerRow: {
    marginTop: 8,
  },
  amountText: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 13,
  },
  message: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    marginTop: 4,
  },
  noLimit: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
  },
});
