import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { EmptyState } from '../../src/components/EmptyState';
import { MonthSelector } from '../../src/components/MonthSelector';
import { TransactionItem } from '../../src/components/TransactionItem';
import { useWebRefocus } from '../../src/hooks/useWebRefocus';
import { useTheme } from '../../src/theme/ThemeContext';
import { deleteTransaction, getTransactionsByMonth } from '../../src/db/transactions';
import type { Transaction } from '../../src/types';
import { showAlert } from '../../src/utils/alert';

export default function TransactionsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [items, setItems] = useState<Transaction[]>([]);

  const load = useCallback(async () => {
    const rows = await getTransactionsByMonth(year, month);
    setItems(rows);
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

  function handlePress(item: Transaction) {
    showAlert(item.category, 'O que você gostaria de fazer com esse lançamento?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Editar',
        onPress: () => router.push({ pathname: '/transaction-form', params: { id: String(item.id) } }),
      },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          await deleteTransaction(item.id);
          load();
        },
      },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <MonthSelector year={year} month={month} onPrev={goPrevMonth} onNext={goNextMonth} />
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <TransactionItem transaction={item} onPress={() => handlePress(item)} />}
        contentContainerStyle={[styles.list, items.length === 0 && styles.emptyList]}
        ListEmptyComponent={
          <EmptyState
            title="Nenhum lançamento por aqui ainda"
            subtitle="Que tal registrar o primeiro gasto ou receita do mês?"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  emptyList: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
