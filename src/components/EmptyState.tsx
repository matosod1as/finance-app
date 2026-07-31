import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useTheme } from '../theme/ThemeContext';

interface Props {
  title: string;
  subtitle?: string;
}

export function EmptyState({ title, subtitle }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.wrap}>
      <Svg width={120} height={100} viewBox="0 0 120 100">
        <Path
          d="M60 12c-6 10-28 8-28 34 0 20 14 34 28 34s28-14 28-34c0-26-22-24-28-34z"
          fill={colors.cardIncome}
        />
        <Circle cx="50" cy="46" r="4" fill={colors.textSecondary} />
        <Circle cx="70" cy="46" r="4" fill={colors.textSecondary} />
        <Path
          d="M50 58c4 5 16 5 20 0"
          stroke={colors.textSecondary}
          strokeWidth={3}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M18 90c20-10 64-10 84 0"
          stroke={colors.border}
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>
      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      {!!subtitle && <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
    gap: 8,
  },
  title: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    textAlign: 'center',
  },
});
