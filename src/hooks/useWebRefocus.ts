import { useEffect } from 'react';
import { Platform } from 'react-native';

export function useWebRefocus(callback: () => void) {
  useEffect(() => {
    if (Platform.OS !== 'web') return;

    function handleFocus() {
      callback();
    }
    function handleVisibility() {
      if (document.visibilityState === 'visible') callback();
    }

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [callback]);
}
