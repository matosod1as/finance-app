import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Transaction } from '../types';
import { getCategoryInfo } from '../constants/categories';
import { useTheme } from '../theme/ThemeContext';
import { cardShadow } from '../theme/shadow';
import { formatCurrency, formatDate } from '../utils/format';

interface Props {
  transaction: Transaction;
  onPress: () => void;
}

export function TransactionItem({ transaction, onPress }: Props) {
  const { colors, radius } = useTheme();
  const info = getCategoryInfo(transaction.category, transaction.type);
  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? colors.income : colors.expense;

  return (
    <Pressable
      style={[styles.row, { backgroundColor: colors.card, borderRadius: radius.lg }, cardShadow(colors.shadowColor)]}
      onPress={onPress}
    >
      <View style={[styles.iconWrap, { backgroundColor: info.color + '30' }]}>
        <Ionicons name={info.icon as any} size={20} color={info.color} />
      </View>
      <View style={styles.middle}>
        <Text style={[styles.category, { color: colors.textPrimary }]}>{transaction.category}</Text>
        {!!transaction.description && (
          <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={1}>
            {transaction.description}
          </Text>
        )}
      </View>
      <View style={styles.right}>
        <Text style={[styles.amount, { color: amountColor }]}>
          {isIncome ? '+' : '−'} {formatCurrency(transaction.amount)}
        </Text>
        <Text style={[styles.date, { color: colors.textMuted }]}>{formatDate(transaction.date)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  middle: {
    flex: 1,
  },
  category: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 15,
  },
  description: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  amount: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 15,
  },
  date: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 12,
    marginTop: 2,
  },
});
