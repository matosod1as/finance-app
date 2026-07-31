import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { isAdmin } from '../src/auth/admin';
import { useAuth } from '../src/auth/AuthContext';
import { supabase } from '../src/lib/supabase';
import { useTheme } from '../src/theme/ThemeContext';
import { cardShadow } from '../src/theme/shadow';
import { formatDateTime } from '../src/utils/format';

interface AdminUser {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at: string | null;
}

export default function AdminScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const { colors, radius } = useTheme();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const admin = isAdmin(user);

  useEffect(() => {
    if (!admin) {
      router.replace('/');
    }
  }, [admin, router]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase.functions.invoke('list-users');
    if (err) {
      setError('Não deu pra carregar a lista agora. Tenta de novo em instantes.');
    } else {
      setUsers(data.users ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (admin) load();
  }, [admin, load]);

  if (!admin) return null;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Pessoas com conta</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {users.length} {users.length === 1 ? 'pessoa cadastrada' : 'pessoas cadastradas'}
      </Text>

      {loading && <ActivityIndicator color={colors.accent} style={styles.loading} />}
      {!!error && <Text style={[styles.error, { color: colors.expense }]}>{error}</Text>}

      {!loading &&
        users.map((u) => (
          <View key={u.id} style={[styles.card, { backgroundColor: colors.card, borderRadius: radius.lg }, cardShadow(colors.shadowColor)]}>
            <Text style={[styles.email, { color: colors.textPrimary }]}>{u.email}</Text>
            <Text style={[styles.meta, { color: colors.textSecondary }]}>
              Cadastrado em {formatDateTime(u.created_at)}
            </Text>
            <Text style={[styles.meta, { color: colors.textSecondary }]}>
              {u.last_sign_in_at ? `Último acesso em ${formatDateTime(u.last_sign_in_at)}` : 'Ainda não fez login'}
            </Text>
          </View>
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 20,
    marginTop: 8,
  },
  subtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 14,
    marginTop: 4,
    marginBottom: 20,
  },
  loading: {
    marginTop: 20,
  },
  error: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 14,
    marginTop: 12,
  },
  card: {
    padding: 16,
    marginBottom: 12,
  },
  email: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 15,
  },
  meta: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    marginTop: 4,
  },
});
