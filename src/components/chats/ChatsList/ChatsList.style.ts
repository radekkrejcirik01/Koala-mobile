import { createStyles } from '@utils/general/createStyles';

export const useChatsListStyle = createStyles((colors) => ({
  container: {
    flex: 1
  },
  // At least the list's height, so it can be grabbed below the chats
  listContainer: {
    flexGrow: 1,
    paddingTop: 5,
    paddingBottom: 50,
    paddingHorizontal: 10
  },
  listEmptyText: {
    marginTop: 100,
    color: colors.textSecondary,
    alignSelf: 'center',
    textAlign: 'center',
    fontWeight: '500'
  },
  // A small room, in points since a percentage of the list's empty view
  // can fall back to the image's own size
  listEmptyImage: {
    marginTop: 24,
    width: 300,
    height: 200,
    alignSelf: 'center'
  }
}));
