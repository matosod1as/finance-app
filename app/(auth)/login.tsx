import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useAuth } from '../../src/auth/AuthContext';
import { useTheme } from '../../src/theme/ThemeContext';

export default function LoginScreen() {
  const { colors, radius } = useTheme();
  const { signIn } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const passwordRef = useRef<TextInput>(null);

  async function handleSubmit() {
    if (!email || !password) {
      setError('Preenche email e senha pra continuar.');
      return;
    }
    setLoading(true);
    setError(null);
    const { error: err } = await signIn(email.trim(), password);
    setLoading(false);
    if (err) setError(err);
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.iconWrap, { backgroundColor: colors.cardIncome }]}>
          <Ionicons name="leaf" size={32} color={colors.income} />
        </View>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Que bom te ver de novo</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Entra com seu email e senha pra continuar de onde parou.
        </Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Email</Text>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, borderRadius: radius.lg, color: colors.textPrimary }]}
          value={email}
          onChangeText={setEmail}
          placeholder="voce@email.com"
          placeholderTextColor={colors.textMuted}
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="emailAddress"
          returnKeyType="next"
          blurOnSubmit={false}
          onSubmitEditing={() => passwordRef.current?.focus()}
        />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Senha</Text>
        <TextInput
          ref={passwordRef}
          style={[styles.input, { backgroundColor: colors.card, borderRadius: radius.lg, color: colors.textPrimary }]}
          value={password}
          onChangeText={setPassword}
          placeholder="Sua senha"
          placeholderTextColor={colors.textMuted}
          secureTextEntry
          textContentType="password"
          returnKeyType="go"
          onSubmitEditing={handleSubmit}
        />

        {!!error && <Text style={[styles.error, { color: colors.expense }]}>{error}</Text>}

        <Pressable
          style={[styles.button, { backgroundColor: colors.accent, borderRadius: radius.xl }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.accentText} />
          ) : (
            <Text style={[styles.buttonText, { color: colors.accentText }]}>Entrar</Text>
          )}
        </Pressable>

        <Pressable style={styles.link} onPress={() => router.push('/(auth)/signup')}>
          <Text style={[styles.linkText, { color: colors.textSecondary }]}>
            Ainda não tem conta? <Text style={{ color: colors.accent, fontFamily: 'Nunito_700Bold' }}>Criar uma</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 80,
    alignItems: 'center',
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 22,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
    paddingHorizontal: 12,
  },
  label: {
    alignSelf: 'flex-start',
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 13,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    width: '100%',
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 15,
  },
  error: {
    width: '100%',
    fontFamily: 'Nunito_400Regular',
    fontSize: 13,
    marginTop: 16,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 28,
  },
  buttonText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
  },
  link: {
    marginTop: 20,
    paddingVertical: 12,
  },
  linkText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 14,
  },
});
