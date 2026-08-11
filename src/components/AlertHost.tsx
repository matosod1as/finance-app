import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { registerAlertListener, type AlertButton, type AlertState } from '../utils/alert';

export function AlertHost() {
  const { colors, radius } = useTheme();
  const [state, setState] = useState<AlertState | null>(null);

  useEffect(() => registerAlertListener(setState), []);

  if (!state) return null;

  function handlePress(button: AlertButton) {
    setState(null);
    button.onPress?.();
  }

  return (
    <Modal visible transparent animationType="fade" onRequestClose={() => setState(null)}>
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: colors.card, borderRadius: radius.xl }]}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>{state.title}</Text>
          {!!state.message && (
            <Text style={[styles.message, { color: colors.textSecondary }]}>{state.message}</Text>
          )}
          <View style={styles.buttons}>
            {state.buttons.map((button, index) => {
              const bg =
                button.style === 'destructive'
                  ? colors.cardExpense
                  : button.style === 'cancel'
                    ? colors.cardNeutral
                    : colors.accent;
              const fg =
                button.style === 'destructive'
                  ? colors.expense
                  : button.style === 'cancel'
                    ? colors.textSecondary
                    : colors.accentText;
              return (
                <Pressable
                  key={index}
                  style={[styles.button, { backgroundColor: bg, borderRadius: radius.lg }]}
                  onPress={() => handlePress(button)}
                >
                  <Text style={[styles.buttonText, { color: fg }]}>{button.text}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    padding: 24,
  },
  title: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 18,
    textAlign: 'center',
  },
  message: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  buttons: {
    marginTop: 22,
    gap: 10,
  },
  button: {
    paddingVertical: 13,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 15,
  },
});
