import { StyleSheet } from 'react-native';
import COLORS from '@constants/COLORS';

// White in both themes, like the HomeButton

export const ShareButtonStyle = StyleSheet.create({
  container: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84
  },
  emoji: {
    fontSize: 34
  }
});
