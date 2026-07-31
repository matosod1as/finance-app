import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { cardShadow } from '../theme/shadow';
import { getBalanceMessage } from '../utils/microcopy';
import { formatCurrency } from '../utils/format';

interface Props {
  income: number;
  expense: number;
  balance: number;
}

export function SummaryCard({ income, expense, balance }: Props) {
  const { colors, radius, spacing } = useTheme();
  const message = getBalanceMessage(income, expense, balance);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderRadius: radius.xl, padding: spacing.lg },
        cardShadow(colors.shadowColor),
      ]}
    >
      <Text style={[styles.balanceLabel, { color: colors.textSecondary }]}>Saldo do mês</Text>
      <Text style={[styles.balanceValue, { color: colors.textPrimary }]}>{formatCurrency(balance)}</Text>
      <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>

      <View style={styles.row}>
        <View
          style={[
            styles.pill,
            { backgroundColor: colors.cardIncome, borderRadius: radius.md, marginRight: spacing.sm },
          ]}
        >
          <Text style={[styles.pillLabel, { color: colors.textSecondary }]}>Receitas</Text>
          <Text style={[styles.pillValue, { color: colors.income }]}>{formatCurrency(income)}</Text>
        </View>
        <View style={[styles.pill, { backgroundColor: colors.cardExpense, borderRadius: radius.md }]}>
          <Text style={[styles.pillLabel, { color: colors.textSecondary }]}>Despesas</Text>
          <Text style={[styles.pillValue, { color: colors.expense }]}>{formatCurrency(expense)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 12,
  },
  balanceLabel: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 14,
  },
  balanceValue: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 34,
    marginTop: 6,
  },
  message: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 14,
    marginTop: 6,
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
  },
  pill: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  pillLabel: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 12,
    marginBottom: 4,
  },
  pillValue: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
  },
});
