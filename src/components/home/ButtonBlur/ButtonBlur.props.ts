import { StyleProp, ViewStyle } from 'react-native';

export interface ButtonBlurProps {
  // The button's size and corner radius
  size: number;
  radius: number;
  // How far the blur reaches around the button
  spread: number;
  // Positions the blur, its top left is spread away from the button's
  style?: StyleProp<ViewStyle>;
}
