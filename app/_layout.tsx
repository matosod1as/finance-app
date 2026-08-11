import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  useFonts,
} from '@expo-google-fonts/nunito';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '../src/auth/AuthContext';
import { AlertHost } from '../src/components/AlertHost';
import { OfflineNotice } from '../src/components/OfflineNotice';
import { darkPalette, lightPalette } from '../src/theme/palette';
import { ThemeProvider, useTheme } from '../src/theme/ThemeContext';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
  });

  if (!fontsLoaded) {
    return <PlainLoading />;
  }

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <AuthProvider>
          <Navigation />
        </AuthProvider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

function Navigation() {
  const { colors, isDark } = useTheme();
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    const inAuthGroup = segments[0] === '(auth)';
    if (!session && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (session && inAuthGroup) {
      router.replace('/');
    }
  }, [session, loading, segments, router]);

  if (loading) {
    return <Loading />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <OfflineNotice />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: { color: colors.textPrimary, fontFamily: 'Nunito_700Bold' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen
          name="transaction-form"
          options={{ title: 'Lançamento', presentation: 'modal' }}
        />
        <Stack.Screen
          name="budget-form"
          options={{ title: 'Limite mensal', presentation: 'modal' }}
        />
        <Stack.Screen name="admin" options={{ title: 'Painel admin' }} />
      </Stack>
      <AlertHost />
    </View>
  );
}

function Loading() {
  const scheme = useColorScheme();
  const bg = scheme === 'dark' ? darkPalette.background : lightPalette.background;
  const fg = scheme === 'dark' ? darkPalette.accent : lightPalette.accent;
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: bg }}>
      <ActivityIndicator color={fg} />
    </View>
  );
}

function PlainLoading() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: lightPalette.background }}>
      <ActivityIndicator color={lightPalette.accent} />
    </View>
  );
}
