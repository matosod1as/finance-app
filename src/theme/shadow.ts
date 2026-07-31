import { Platform } from 'react-native';

export function cardShadow(color: string) {
  if (Platform.OS === 'web') {
    return { boxShadow: `0px 4px 16px ${color}22` } as any;
  }
  return {
    shadowColor: color,
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  };
}

export function fabShadow(color: string) {
  if (Platform.OS === 'web') {
    return { boxShadow: `0px 6px 20px ${color}55` } as any;
  }
  return {
    shadowColor: color,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  };
}
