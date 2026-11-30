import { StyleSheet } from 'react-native';

export const HomeScreenStyle = StyleSheet.create({
  container: {
    flex: 1
  },
  // The buttons float centered over the bottom of the list
  buttonsRow: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20
  },
  listContainer: {
    paddingTop: 0,
    paddingBottom: 180
  }
});
