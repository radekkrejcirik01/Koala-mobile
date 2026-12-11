import { StyleSheet } from 'react-native';
import { createStyles } from '@utils/general/createStyles';

export const useBackButtonStyle = createStyles((colors) => ({
  container: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 23,
    marginLeft: 5,
    backgroundColor: colors.surface_200
  },
  glassContainer: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5
  },
  glass: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 23
  },
  icon: {
    marginRight: 2
  },
  // The arrow's open side makes it look right heavy in the glass circle
  glassIcon: {
    marginRight: 3
  }
}));
