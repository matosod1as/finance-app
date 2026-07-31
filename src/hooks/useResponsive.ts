import { Platform, useWindowDimensions } from 'react-native';

const DESKTOP_BREAKPOINT = 900;

export function useResponsive() {
  const { width } = useWindowDimensions();
  const isWideWeb = Platform.OS === 'web' && width >= DESKTOP_BREAKPOINT;
  return { isWideWeb, width };
}
