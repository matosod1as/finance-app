import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { MONTH_NAMES } from '../utils/format';

interface Props {
  year: number;
  month: number; // 1-12
  onPrev: () => void;
  onNext: () => void;
}

export function MonthSelector({ year, month, onPrev, onNext }: Props) {
  const { colors, radius } = useTheme();

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onPrev}
        hitSlop={12}
        style={[styles.button, { backgroundColor: colors.cardNeutral, borderRadius: radius.md }]}
      >
        <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
      </Pressable>
      <Text style={[styles.label, { color: colors.textPrimary }]}>
        {MONTH_NAMES[month - 1]} {year}
      </Text>
      <Pressable
        onPress={onNext}
        hitSlop={12}
        style={[styles.button, { backgroundColor: colors.cardNeutral, borderRadius: radius.md }]}
      >
        <Ionicons name="chevron-forward" size={20} color={colors.textPrimary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 16,
    paddingBottom: 4,
  },
  button: {
    padding: 8,
  },
  label: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 17,
    marginHorizontal: 18,
    minWidth: 150,
    textAlign: 'center',
  },
});
