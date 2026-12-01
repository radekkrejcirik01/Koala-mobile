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
    justifyContent: 'center',
    // Like the share button's, stands out over the chats
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84
  }
});
