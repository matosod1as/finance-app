import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CategoryChart } from '../../src/components/CategoryChart';
import { MonthSelector } from '../../src/components/MonthSelector';
import { SummaryCard } from '../../src/components/SummaryCard';
import { TransactionItem } from '../../src/components/TransactionItem';
import { useResponsive } from '../../src/hooks/useResponsive';
import { useWebRefocus } from '../../src/hooks/useWebRefocus';
import { useTheme } from '../../src/theme/ThemeContext';
import { cardShadow, fabShadow } from '../../src/theme/shadow';
import { getCategoryTotals, getSummaryByMonth, getTransactionsByMonth } from '../../src/db/transactions';
import type { CategoryTotal, MonthSummary, Transaction } from '../../src/types';
import { getTopCategoryMessage } from '../../src/utils/microcopy';

export default function Dashboard() {
  const router = useRouter();
  const { colors, radius } = useTheme();
  const { isWideWeb } = useResponsive();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [summary, setSummary] = useState<MonthSummary>({ income: 0, expense: 0, balance: 0 });
  const [expenseTotals, setExpenseTotals] = useState<CategoryTotal[]>([]);
  const [recent, setRecent] = useState<Transaction[]>([]);

  const load = useCallback(async () => {
    const [s, cats, txs] = await Promise.all([
      getSummaryByMonth(year, month),
      getCategoryTotals(year, month, 'expense'),
      getTransactionsByMonth(year, month),
    ]);
    setSummary(s);
    setExpenseTotals(cats);
    setRecent(txs.slice(0, 5));
  }, [year, month]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  useWebRefocus(load);

  function goPrevMonth() {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  }

  function goNextMonth() {
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  }

  const chartCard = (
    <View style={[styles.chartCard, { backgroundColor: colors.card, borderRadius: radius.xl }, cardShadow(colors.shadowColor)]}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Para onde foi o dinheiro</Text>
      <CategoryChart data={expenseTotals} type="expense" />
      {expenseTotals.length > 0 && (
        <Text style={[styles.chartFooter, { color: colors.textSecondary }]}>
          {getTopCategoryMessage(expenseTotals[0].category)}
        </Text>
      )}
    </View>
  );

  const recentCard = (
    <View style={[styles.recentCard, { backgroundColor: colors.card, borderRadius: radius.xl }, cardShadow(colors.shadowColor)]}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Atividade recente</Text>
      {recent.length === 0 ? (
        <Text style={[styles.chartFooter, { color: colors.textSecondary }]}>Nenhum lançamento ainda esse mês</Text>
      ) : (
        recent.map((tx) => (
          <TransactionItem
            key={tx.id}
            transaction={tx}
            onPress={() => router.push({ pathname: '/transaction-form', params: { id: String(tx.id) } })}
          />
        ))
      )}
      <Pressable
        style={[styles.linkRow, { backgroundColor: colors.cardNeutral, borderRadius: radius.lg }]}
        onPress={() => router.push('/transactions')}
      >
        <Text style={[styles.linkText, { color: colors.textPrimary }]}>Ver todo o extrato</Text>
        <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
      </Pressable>
    </View>
  );

  if (isWideWeb) {
    return (
      <View style={styles.desktopContainer}>
        <MonthSelector year={year} month={month} onPrev={goPrevMonth} onNext={goNextMonth} />
        <View style={styles.desktopRow}>
          <View style={styles.desktopLeft}>
            <SummaryCard income={summary.income} expense={summary.expense} balance={summary.balance} />
            {recentCard}
          </View>
          <View style={styles.desktopRight}>{chartCard}</View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <MonthSelector year={year} month={month} onPrev={goPrevMonth} onNext={goNextMonth} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <SummaryCard income={summary.income} expense={summary.expense} balance={summary.balance} />
        {chartCard}

        <Pressable
          style={[styles.linkRow, { backgroundColor: colors.cardNeutral, borderRadius: radius.lg }]}
          onPress={() => router.push('/transactions')}
        >
          <Text style={[styles.linkText, { color: colors.textPrimary }]}>Ver todo o extrato</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
        </Pressable>
      </ScrollView>

      <Pressable
        style={[styles.fab, { backgroundColor: colors.accent }, fabShadow(colors.accent)]}
        onPress={() => router.push({ pathname: '/transaction-form' })}
      >
        <Ionicons name="add" size={28} color={colors.accentText} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 100,
  },
  desktopContainer: {
    flex: 1,
  },
  desktopRow: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 12,
  },
  desktopLeft: {
    flex: 1,
    gap: 20,
  },
  desktopRight: {
    flex: 1,
  },
  sectionTitle: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 4,
  },
  chartCard: {
    marginHorizontal: 16,
    marginTop: 12,
    paddingBottom: 4,
  },
  recentCard: {
    marginHorizontal: 16,
    paddingBottom: 12,
  },
  chartFooter: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    textAlign: 'center',
    paddingBottom: 18,
    paddingHorizontal: 16,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  linkText: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 15,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
