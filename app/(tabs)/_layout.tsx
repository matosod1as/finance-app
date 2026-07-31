import { Ionicons } from '@expo/vector-icons';
import { Slot, Tabs, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { isAdmin } from '../../src/auth/admin';
import { useAuth } from '../../src/auth/AuthContext';
import { Sidebar } from '../../src/components/Sidebar';
import { useResponsive } from '../../src/hooks/useResponsive';
import { useTheme } from '../../src/theme/ThemeContext';

export default function TabsLayout() {
  const { colors } = useTheme();
  const { isWideWeb } = useResponsive();

  if (isWideWeb) {
    return <DesktopShell />;
  }

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
        headerTintColor: colors.textPrimary,
        headerTitleStyle: { color: colors.textPrimary, fontFamily: 'Nunito_700Bold' },
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopWidth: 0,
          height: 88,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: 'Nunito_600SemiBold', fontSize: 11 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Finanças',
          tabBarLabel: 'Início',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
          headerRight: () => <HeaderActions />,
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: 'Extrato',
          tabBarLabel: 'Extrato',
          tabBarIcon: ({ color, size }) => <Ionicons name="receipt" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="budget"
        options={{
          title: 'Orçamento',
          tabBarLabel: 'Orçamento',
          tabBarIcon: ({ color, size }) => <Ionicons name="pie-chart" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: 'Relatórios',
          tabBarLabel: 'Relatórios',
          tabBarIcon: ({ color, size }) => <Ionicons name="bar-chart" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}

function HeaderActions() {
  const { colors } = useTheme();
  const { user, signOut } = useAuth();
  const router = useRouter();

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {isAdmin(user) && (
        <Pressable onPress={() => router.push('/admin')} hitSlop={12} style={{ marginRight: 16 }}>
          <Ionicons name="shield-checkmark-outline" size={22} color={colors.textSecondary} />
        </Pressable>
      )}
      <Pressable onPress={() => signOut()} hitSlop={12} style={{ marginRight: 16 }}>
        <Ionicons name="log-out-outline" size={22} color={colors.textSecondary} />
      </Pressable>
    </View>
  );
}

function DesktopShell() {
  const { colors } = useTheme();

  return (
    <View style={[styles.desktopContainer, { backgroundColor: colors.background }]}>
      <Sidebar />
      <View style={styles.content}>
        <View style={styles.centered}>
          <Slot />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  desktopContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  content: {
    flex: 1,
    paddingVertical: 32,
    paddingHorizontal: 40,
  },
  centered: {
    flex: 1,
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
  },
});
