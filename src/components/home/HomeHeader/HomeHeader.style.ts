import { StyleSheet } from 'react-native';
import COLORS from '@constants/COLORS';

// White with a dark icon in both themes

export const HomeHeaderStyle = StyleSheet.create({
  addFriendsView: {
    height: 45,
    width: 45,
    borderRadius: 20,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
