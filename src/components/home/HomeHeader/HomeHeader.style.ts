import { StyleSheet } from 'react-native';
import COLORS from '@constants/COLORS';

// White with a dark icon in both themes, Liquid Glass on iOS

export const HomeHeaderStyle = StyleSheet.create({
  addFriendsView: {
    height: 52,
    width: 52,
    borderRadius: 26,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center'
  },
  addFriendsGlassView: {
    height: 52,
    width: 52,
    alignItems: 'center',
    justifyContent: 'center'
  },
  // Behind the buddies, the native view would shift them
  glass: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 26
  }
});
