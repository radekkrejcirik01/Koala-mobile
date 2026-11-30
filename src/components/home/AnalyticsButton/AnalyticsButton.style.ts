import { StyleSheet } from 'react-native';
import COLORS from '@constants/COLORS';

export const ANALYTICS_BUTTON_SIZE = 54;

// Like the header's add friend button but bigger, white in both themes

export const AnalyticsButtonStyle = StyleSheet.create({
  container: {
    width: ANALYTICS_BUTTON_SIZE,
    height: ANALYTICS_BUTTON_SIZE,
    borderRadius: 24,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
