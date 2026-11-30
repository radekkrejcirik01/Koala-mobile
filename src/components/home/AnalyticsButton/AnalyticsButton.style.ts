import { StyleSheet } from 'react-native';
import COLORS from '@constants/COLORS';

export const ANALYTICS_BUTTON_SIZE = 56;

// White in both themes, like the ShareButton

export const AnalyticsButtonStyle = StyleSheet.create({
  container: {
    width: ANALYTICS_BUTTON_SIZE,
    height: ANALYTICS_BUTTON_SIZE,
    borderRadius: ANALYTICS_BUTTON_SIZE / 2,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84
  }
});
