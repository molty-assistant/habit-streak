import { useColorScheme as useRNColorScheme } from 'react-native';
import { Colors } from '../constants/theme';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceSecondary: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  success: string;
  successLight: string;
  warning: string;
  warningLight: string;
  danger: string;
  dangerLight: string;
  accent: string;
}

export function useThemeColors(): ThemeColors {
  const scheme = useRNColorScheme();
  return scheme === 'dark' ? Colors.dark : Colors.light;
}

export function useIsDark(): boolean {
  const scheme = useRNColorScheme();
  return scheme === 'dark';
}
