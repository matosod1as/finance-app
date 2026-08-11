export type AlertButton = {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
};

export type AlertState = {
  title: string;
  message?: string;
  buttons: AlertButton[];
};

type Listener = (state: AlertState | null) => void;

let listener: Listener | null = null;

export function registerAlertListener(fn: Listener) {
  listener = fn;
  return () => {
    if (listener === fn) listener = null;
  };
}

export function showAlert(title: string, message?: string, buttons?: AlertButton[]) {
  const finalButtons = buttons && buttons.length > 0 ? buttons : [{ text: 'OK' }];
  listener?.({ title, message, buttons: finalButtons });
}
