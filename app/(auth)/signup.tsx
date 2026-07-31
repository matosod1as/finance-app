import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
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

export default function SignupScreen() {
  const { colors, radius } = useTheme();
  const { signUp } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const passwordRef = useRef<TextInput>(null);
  const confirmPasswordRef = useRef<TextInput>(null);

  async function handleSubmit() {
    if (!email || !password) {
      setError('Preenche email e senha pra continuar.');
      return;
    }
    if (password.length < 6) {
      setError('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não são iguais, confere de novo?');
      return;
    }
    setLoading(true);
    setError(null);
    const { error: err } = await signUp(email.trim(), password);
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
        <View style={[styles.iconWrap, { backgroundColor: colors.cardNeutral }]}>
          <Ionicons name="sparkles" size={30} color={colors.accent} />
        </View>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Vamos começar</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Cria sua conta pra guardar seus lançamentos com segurança e acessar de qualquer lugar.
        </Text>

        <View style={styles.form}>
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
            placeholder="Pelo menos 6 caracteres"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            textContentType="newPassword"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => confirmPasswordRef.current?.focus()}
          />

          <Text style={[styles.label, { color: colors.textSecondary }]}>Confirme a senha</Text>
          <TextInput
            ref={confirmPasswordRef}
            style={[styles.input, { backgroundColor: colors.card, borderRadius: radius.lg, color: colors.textPrimary }]}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Repete a senha"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            textContentType="newPassword"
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
              <Text style={[styles.buttonText, { color: colors.accentText }]}>Criar conta</Text>
            )}
          </Pressable>
        </View>

        <Pressable style={styles.link} onPress={() => router.back()}>
          <Text style={[styles.linkText, { color: colors.textSecondary }]}>
            Já tem conta? <Text style={{ color: colors.accent, fontFamily: 'Nunito_700Bold' }}>Entrar</Text>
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
  form: {
    width: '100%',
    maxWidth: 320,
    alignSelf: 'center',
  },
  label: {
    alignSelf: 'flex-start',
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 13,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 11,
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 14,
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
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 24,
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
