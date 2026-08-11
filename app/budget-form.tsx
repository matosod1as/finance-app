import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useEffect, useLayoutEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { getCategoryInfo } from '../src/constants/categories';
import { getBudgets, removeBudget, setBudget } from '../src/db/budgets';
import { useTheme } from '../src/theme/ThemeContext';
import { showAlert } from '../src/utils/alert';

export default function BudgetForm() {
  const router = useRouter();
  const navigation = useNavigation();
  const { colors, radius } = useTheme();
  const { category } = useLocalSearchParams<{ category: string }>();
  const info = getCategoryInfo(category, 'expense');

  const [limitText, setLimitText] = useState('');
  const [hasExisting, setHasExisting] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({ title: category });
  }, [navigation, category]);

  useEffect(() => {
    (async () => {
      const budgets = await getBudgets();
      const existing = budgets.find((b) => b.category === category);
      if (existing) {
        setLimitText(String(existing.monthly_limit).replace('.', ','));
        setHasExisting(true);
      }
      setLoaded(true);
    })();
  }, [category]);

  async function handleSave() {
    const value = parseFloat(limitText.replace(',', '.'));
    if (!value || value <= 0) {
      showAlert('Faltou o valor', 'Me conta qual seria um combinado razoável pra essa categoria.');
      return;
    }
    await setBudget(category, value);
    router.back();
  }

  async function handleRemove() {
    await removeBudget(category);
    router.back();
  }

  if (!loaded) return null;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.iconWrap, { backgroundColor: info.color + '30' }]}>
        <Ionicons name={info.icon as any} size={28} color={info.color} />
      </View>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Qual seria um bom combinado para {category.toLowerCase()}?</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Isso é só uma referência pra você, sem cobrança nenhuma.
      </Text>

      <View style={[styles.amountBox, { backgroundColor: colors.card, borderRadius: radius.lg }]}>
        <Text style={[styles.currencyPrefix, { color: colors.textPrimary }]}>R$</Text>
        <TextInput
          style={[styles.amountInput, { color: colors.textPrimary }]}
          value={limitText}
          onChangeText={setLimitText}
          keyboardType="decimal-pad"
          placeholder="0,00"
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <Pressable
        style={[styles.saveButton, { backgroundColor: colors.accent, borderRadius: radius.xl }]}
        onPress={handleSave}
      >
        <Text style={[styles.saveButtonText, { color: colors.accentText }]}>Salvar combinado</Text>
      </Pressable>

      {hasExisting && (
        <Pressable style={styles.removeButton} onPress={handleRemove}>
          <Text style={[styles.removeButtonText, { color: colors.expense }]}>Remover limite dessa categoria</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  subtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    width: '100%',
  },
  currencyPrefix: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 22,
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontFamily: 'Nunito_700Bold',
    fontSize: 28,
    paddingVertical: 8,
  },
  saveButton: {
    width: '100%',
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 28,
  },
  saveButtonText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
  },
  removeButton: {
    marginTop: 18,
    paddingVertical: 12,
  },
  removeButtonText: {
    fontFamily: 'Nunito_600SemiBold',
  },
});
