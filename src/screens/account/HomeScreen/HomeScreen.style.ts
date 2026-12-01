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
  // Lined up with the header's add friend button
  analyticsButton: {
    position: 'absolute',
    left: 30
  },
  // Floats over the bottom of the list, lined up with the header's
  // profile photo
  buttonsRow: {
    position: 'absolute',
    right: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20
  },
  // Lined up with the chat photos
  sectionTitle: {
    marginLeft: 10,
    marginBottom: 4,
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold'
  },
  listContainer: {
    paddingTop: 0,
    paddingBottom: 190
  }
}));
