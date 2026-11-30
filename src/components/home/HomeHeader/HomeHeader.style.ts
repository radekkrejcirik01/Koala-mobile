import { createStyles } from '@utils/general/createStyles';
import COLORS from '@constants/COLORS';

// The round buttons stay white with dark icons in both themes

export const useHomeHeaderStyle = createStyles((colors) => ({
  container: {
    paddingTop: 10,
    // Room above the list's pull to refresh spinner
    paddingBottom: 20,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center'
  },
  // Equal sides keep the title centered
  side: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  profileSide: {
    justifyContent: 'flex-end'
  },
  titleText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold'
  },
  addFriendsContainer: {},
  addFriendsView: {
    height: 45,
    width: 45,
    borderRadius: 20,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center'
  }
}));
