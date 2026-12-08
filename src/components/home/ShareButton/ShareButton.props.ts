import { StyleProp, ViewStyle } from 'react-native';

export interface ShareButtonProps {
  onPress: () => void;
  // Shown next to the icon in a wide pill, round without it
  label?: string;
  style?: StyleProp<ViewStyle>;
}
