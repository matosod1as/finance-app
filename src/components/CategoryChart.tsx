import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import type { CategoryTotal } from '../types';
import { getCategoryInfo } from '../constants/categories';
import { useTheme } from '../theme/ThemeContext';
import { formatCurrency } from '../utils/format';
import { EmptyState } from './EmptyState';

interface Props {
  data: CategoryTotal[];
  type: 'income' | 'expense';
}

const SIZE = 160;
const STROKE = 22;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 6;

export function CategoryChart({ data, type }: Props) {
  const { colors, radius } = useTheme();
  const total = data.reduce((sum, d) => sum + d.total, 0);

  if (total === 0) {
    return <EmptyState title="Nada por aqui ainda" subtitle="Assim que você registrar algo, ele aparece nesse gráfico" />;
  }

  let cumulative = 0;

  return (
    <View style={styles.wrap}>
      <Svg width={SIZE} height={SIZE}>
        <Circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} stroke={colors.trackBackground} strokeWidth={STROKE} fill="none" />
        {data.map((item) => {
          const info = getCategoryInfo(item.category, type);
          const fraction = item.total / total;
          const dash = Math.max(fraction * CIRCUMFERENCE - GAP, 0);
          const offset = -cumulative;
          cumulative += fraction * CIRCUMFERENCE;
          return (
            <Circle
              key={item.category}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              stroke={info.color}
              strokeWidth={STROKE}
              strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
              strokeDashoffset={offset}
              strokeLinecap="round"
              fill="none"
              rotation={-90}
              origin={`${SIZE / 2}, ${SIZE / 2}`}
            />
          );
        })}
      </Svg>
      <View style={styles.legend}>
        {data.map((item) => {
          const info = getCategoryInfo(item.category, type);
          const pct = Math.round((item.total / total) * 100);
          return (
            <View key={item.category} style={styles.legendRow}>
              <View style={styles.legendTop}>
                <Text style={[styles.legendLabel, { color: colors.textPrimary }]} numberOfLines={1}>
                  {item.category}
                </Text>
                <Text style={[styles.legendValue, { color: colors.textSecondary }]}>
                  {formatCurrency(item.total)}
                </Text>
              </View>
              <View style={[styles.track, { backgroundColor: colors.trackBackground, borderRadius: radius.sm }]}>
                <View
                  style={[
                    styles.fill,
                    { width: `${pct}%`, backgroundColor: info.color, borderRadius: radius.sm },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  legend: {
    width: '100%',
    marginTop: 20,
    paddingHorizontal: 16,
  },
  legendRow: {
    marginBottom: 14,
  },
  legendTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  legendLabel: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 14,
    flex: 1,
  },
  legendValue: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
  },
  track: {
    height: 8,
    overflow: 'hidden',
  },
  fill: {
    height: 8,
  },
});
