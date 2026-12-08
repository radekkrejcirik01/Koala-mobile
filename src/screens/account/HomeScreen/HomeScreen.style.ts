import { StyleSheet } from 'react-native';
import { createStyles } from '@utils/general/createStyles';

export const useHomeScreenStyle = createStyles((colors) => ({
  container: {
    flex: 1
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  },
  topBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border
  },
  // Floats over the bottom of the list, placed in HomeScreen
  buttonsRow: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20
  },
  listContainer: {
    paddingTop: 0
  }
}));
