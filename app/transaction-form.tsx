import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useEffect, useLayoutEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../src/constants/categories';
import { useTheme } from '../src/theme/ThemeContext';
import {
  addTransaction,
  deleteTransaction,
  getTransactionById,
  updateTransaction,
} from '../src/db/transactions';
import type { TransactionType } from '../src/types';
import { showAlert } from '../src/utils/alert';
import { todayIso } from '../src/utils/format';

export default function TransactionForm() {
  const router = useRouter();
  const navigation = useNavigation();
  const { colors, radius } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEditing = !!id;

  const [type, setType] = useState<TransactionType>('expense');
  const [amountText, setAmountText] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(todayIso());
  const [loaded, setLoaded] = useState(!isEditing);

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const typeColor = type === 'expense' ? colors.expense : colors.income;

  useLayoutEffect(() => {
    navigation.setOptions({ title: isEditing ? 'Editar lançamento' : 'Novo lançamento' });
  }, [navigation, isEditing]);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const tx = await getTransactionById(id);
      if (tx) {
        setType(tx.type);
        setAmountText(String(tx.amount).replace('.', ','));
        setCategory(tx.category);
        setDescription(tx.description);
        setDate(tx.date);
      }
      setLoaded(true);
    })();
  }, [id, isEditing]);

  function handleTypeChange(next: TransactionType) {
    setType(next);
    setCategory('');
  }

  async function handleSave() {
    const amount = parseFloat(amountText.replace(',', '.'));
    if (!amount || amount <= 0) {
      showAlert('Faltou o valor', 'Me conta quanto foi esse lançamento.');
      return;
    }
    if (!category) {
      showAlert('Faltou a categoria', 'Escolhe uma categoria pra gente organizar certinho.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      showAlert('Data incompleta', 'Use o formato AAAA-MM-DD, ou toque em "Hoje".');
      return;
    }

    const payload = { type, amount, category, description, date };
    if (isEditing && id) {
      await updateTransaction(id, payload);
    } else {
      await addTransaction(payload);
    }
    router.back();
  }

  function handleDelete() {
    if (!id) return;
    showAlert('Remover este lançamento?', 'Você pode desfazer criando ele de novo depois, se precisar.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          await deleteTransaction(id);
          router.back();
        },
      },
    ]);
  }

  if (!loaded) return null;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.segment, { backgroundColor: colors.cardNeutral, borderRadius: radius.lg }]}>
        <Pressable
          style={[
            styles.segmentButton,
            { borderRadius: radius.md },
            type === 'expense' && { backgroundColor: colors.cardExpense },
          ]}
          onPress={() => handleTypeChange('expense')}
        >
          <Text
            style={[
              styles.segmentText,
              { color: colors.textSecondary },
              type === 'expense' && { color: colors.expense },
            ]}
          >
            Saiu dinheiro
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.segmentButton,
            { borderRadius: radius.md },
            type === 'income' && { backgroundColor: colors.cardIncome },
          ]}
          onPress={() => handleTypeChange('income')}
        >
          <Text
            style={[
              styles.segmentText,
              { color: colors.textSecondary },
              type === 'income' && { color: colors.income },
            ]}
          >
            Entrou dinheiro
          </Text>
        </Pressable>
      </View>

      <Text style={[styles.label, { color: colors.textSecondary }]}>Quanto foi?</Text>
      <View style={[styles.amountBox, { backgroundColor: colors.card, borderRadius: radius.lg }]}>
        <Text style={[styles.currencyPrefix, { color: typeColor }]}>R$</Text>
        <TextInput
          style={[styles.amountInput, { color: typeColor }]}
          value={amountText}
          onChangeText={setAmountText}
          keyboardType="decimal-pad"
          placeholder="0,00"
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <Text style={[styles.label, { color: colors.textSecondary }]}>Categoria</Text>
      <View style={styles.chipsWrap}>
        {categories.map((c) => {
          const active = category === c.name;
          return (
            <Pressable
              key={c.name}
              style={[
                styles.chip,
                { borderRadius: radius.xl, backgroundColor: active ? c.color : c.color + '22' },
              ]}
              onPress={() => setCategory(c.name)}
            >
              <Ionicons name={c.icon as any} size={15} color={active ? '#FFFFFF' : c.color} />
              <Text style={[styles.chipText, { color: active ? '#FFFFFF' : c.color }]}>{c.name}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={[styles.label, { color: colors.textSecondary }]}>Quando?</Text>
      <View style={styles.dateRow}>
        <TextInput
          style={[
            styles.dateInput,
            { backgroundColor: colors.card, borderRadius: radius.lg, color: colors.textPrimary },
          ]}
          value={date}
          onChangeText={setDate}
          placeholder="AAAA-MM-DD"
          placeholderTextColor={colors.textMuted}
        />
        <Pressable
          style={[styles.todayButton, { backgroundColor: colors.cardNeutral, borderRadius: radius.lg }]}
          onPress={() => setDate(todayIso())}
        >
          <Text style={[styles.todayButtonText, { color: colors.textPrimary }]}>Hoje</Text>
        </Pressable>
      </View>

      <Text style={[styles.label, { color: colors.textSecondary }]}>Alguma observação? (opcional)</Text>
      <TextInput
        style={[
          styles.textInput,
          { backgroundColor: colors.card, borderRadius: radius.lg, color: colors.textPrimary },
        ]}
        value={description}
        onChangeText={setDescription}
        placeholder="Ex: mercado do mês"
        placeholderTextColor={colors.textMuted}
      />

      <Pressable
        style={[styles.saveButton, { backgroundColor: colors.accent, borderRadius: radius.xl }]}
        onPress={handleSave}
      >
        <Text style={[styles.saveButtonText, { color: colors.accentText }]}>Salvar lançamento</Text>
      </Pressable>

      {isEditing && (
        <Pressable style={styles.deleteButton} onPress={handleDelete}>
          <Text style={[styles.deleteButtonText, { color: colors.expense }]}>Remover este lançamento</Text>
        </Pressable>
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
    paddingBottom: 48,
  },
  segment: {
    flexDirection: 'row',
    padding: 4,
    marginBottom: 8,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  segmentText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
  },
  label: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 13,
    marginTop: 22,
    marginBottom: 8,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 8,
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
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  chipText: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 13,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dateInput: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 15,
  },
  todayButton: {
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  todayButtonText: {
    fontFamily: 'Nunito_700Bold',
  },
  textInput: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontFamily: 'Nunito_400Regular',
    fontSize: 15,
  },
  saveButton: {
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 36,
  },
  saveButtonText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
  },
  deleteButton: {
    alignItems: 'center',
    marginTop: 18,
    paddingVertical: 12,
  },
  deleteButtonText: {
    fontFamily: 'Nunito_600SemiBold',
  },
});
