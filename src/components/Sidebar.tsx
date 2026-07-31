import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { isAdmin } from '../auth/admin';
import { useAuth } from '../auth/AuthContext';
import { useTheme } from '../theme/ThemeContext';
import { cardShadow } from '../theme/shadow';

const BASE_NAV_ITEMS = [
  { href: '/', label: 'Início', icon: 'home' as const },
  { href: '/transactions', label: 'Extrato', icon: 'receipt' as const },
  { href: '/budget', label: 'Orçamento', icon: 'pie-chart' as const },
  { href: '/reports', label: 'Relatórios', icon: 'bar-chart' as const },
];

const ADMIN_NAV_ITEM = { href: '/admin', label: 'Painel admin', icon: 'shield-checkmark' as const };

export function Sidebar() {
  const { colors, radius } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const navItems = isAdmin(user) ? [...BASE_NAV_ITEMS, ADMIN_NAV_ITEM] : BASE_NAV_ITEMS;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.sidebarBackground, borderRightColor: colors.border },
      ]}
    >
      <View style={styles.brand}>
        <View style={[styles.brandIcon, { backgroundColor: colors.cardIncome }]}>
          <Ionicons name="leaf" size={20} color={colors.income} />
        </View>
        <Text style={[styles.brandText, { color: colors.textPrimary }]}>Finanças</Text>
      </View>

      <Pressable
        style={[styles.newButton, { backgroundColor: colors.accent, borderRadius: radius.lg }, cardShadow(colors.accent)]}
        onPress={() => router.push({ pathname: '/transaction-form' })}
      >
        <Ionicons name="add" size={18} color={colors.accentText} />
        <Text style={[styles.newButtonText, { color: colors.accentText }]}>Novo lançamento</Text>
      </Pressable>

      <View style={styles.nav}>
        {navItems.map((item) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Pressable
              key={item.href}
              style={[
                styles.navItem,
                { borderRadius: radius.md },
                isActive ? { backgroundColor: colors.sidebarActive } : null,
              ]}
              onPress={() => router.push(item.href as any)}
            >
              <Ionicons
                name={item.icon}
                size={19}
                color={isActive ? colors.accent : colors.textSecondary}
              />
              <Text
                style={[
                  styles.navLabel,
                  { color: isActive ? colors.textPrimary : colors.textSecondary },
                  isActive ? styles.navLabelActive : null,
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.footer}>
        {!!user?.email && (
          <Text style={[styles.footerEmail, { color: colors.textMuted }]} numberOfLines={1}>
            {user.email}
          </Text>
        )}
        <Pressable style={styles.signOutButton} onPress={() => signOut()}>
          <Ionicons name="log-out-outline" size={16} color={colors.textSecondary} />
          <Text style={[styles.signOutText, { color: colors.textSecondary }]}>Sair</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 240,
    borderRightWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  brandText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 18,
  },
  newButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    marginBottom: 24,
  },
  newButtonText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
  },
  nav: {
    gap: 4,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
    paddingHorizontal: 12,
  },
  navLabel: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 14,
  },
  navLabelActive: {
    fontFamily: 'Nunito_700Bold',
  },
  footer: {
    marginTop: 'auto',
    paddingHorizontal: 4,
    paddingTop: 24,
  },
  footerEmail: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 12,
    marginBottom: 12,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  signOutText: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 13,
  },
});
