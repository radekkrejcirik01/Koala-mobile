import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// The native iOS tab bar's height above the safe area
const IOS_TAB_BAR_HEIGHT = 49;

// How much of the bottom the tab bar covers on a tab screen. The native iOS
// glass tab bar floats over the screen, Android's sits below it
export const useTabBarSpace = (): number => {
  const { bottom } = useSafeAreaInsets();

  return Platform.OS === 'ios' ? bottom + IOS_TAB_BAR_HEIGHT : 0;
};
