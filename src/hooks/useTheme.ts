import { useColorScheme } from 'react-native';
import { beigeTheme, darkTheme } from '../theme.ts';

export const useTheme = () => {
  // Already includes the in-app appearance override, see AppearanceService
  const isDark = useColorScheme() === 'dark';

  // Light mode is beige for everyone, the old background choices are gone
  return { theme: isDark ? darkTheme : beigeTheme, isDark };
};
