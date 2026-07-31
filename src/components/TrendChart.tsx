import { StyleSheet, Text, View } from 'react-native';
import type { MonthlyTrendPoint } from '../types';
import { useTheme } from '../theme/ThemeContext';
import { MONTH_NAMES } from '../utils/format';

interface Props {
  data: MonthlyTrendPoint[];
}

const CHART_HEIGHT = 140;

export function TrendChart({ data }: Props) {
  const { colors, radius } = useTheme();
  const max = Math.max(1, ...data.map((d) => Math.max(d.income, d.expense)));

  return (
    <View>
      <View style={styles.row}>
        {data.map((point) => {
          const incomeHeight = Math.max((point.income / max) * CHART_HEIGHT, point.income > 0 ? 6 : 2);
          const expenseHeight = Math.max((point.expense / max) * CHART_HEIGHT, point.expense > 0 ? 6 : 2);
          return (
            <View key={`${point.year}-${point.month}`} style={styles.column}>
              <View style={[styles.bars, { height: CHART_HEIGHT }]}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: incomeHeight,
                      backgroundColor: colors.income,
                      borderRadius: radius.sm,
                      marginRight: 4,
                    },
                  ]}
                />
                <View
                  style={[
                    styles.bar,
                    { height: expenseHeight, backgroundColor: colors.expense, borderRadius: radius.sm },
                  ]}
                />
              </View>
              <Text style={[styles.label, { color: colors.textSecondary }]}>
                {MONTH_NAMES[point.month - 1].slice(0, 3)}
              </Text>
            </View>
          );
        })}
      </View>
      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.income, borderRadius: radius.sm }]} />
          <Text style={[styles.legendText, { color: colors.textSecondary }]}>Receitas</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.expense, borderRadius: radius.sm }]} />
          <Text style={[styles.legendText, { color: colors.textSecondary }]}>Despesas</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  column: {
    alignItems: 'center',
    flex: 1,
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  bar: {
    width: 10,
  },
  label: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 11,
    marginTop: 8,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    gap: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 10,
    height: 10,
    marginRight: 6,
  },
  legendText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 12,
  },
});
