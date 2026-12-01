import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme } from '../theme.ts';

export const useTheme = () => {
  // Already includes the in-app appearance override, see AppearanceService
  const isDark = useColorScheme() === 'dark';

  return { theme: isDark ? darkTheme : lightTheme, isDark };
};
