import { StyleSheet } from 'react-native';
import COLORS from '@constants/COLORS';

// White in both themes, like the HomeButton

export const SHARE_PILL_WIDTH = 130;
export const SHARE_PILL_HEIGHT = 54;

export const ShareButtonStyle = StyleSheet.create({
  container: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84
  },
  pill: {
    width: SHARE_PILL_WIDTH,
    height: SHARE_PILL_HEIGHT,
    borderRadius: SHARE_PILL_HEIGHT / 2,
    flexDirection: 'row',
    // The buddy's artwork has its own empty space on the left
    gap: 6
  },
  label: {
    color: COLORS.BLACK,
    fontSize: 17,
    fontWeight: '700'
  }
});
