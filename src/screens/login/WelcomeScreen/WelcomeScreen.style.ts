import COLORS from '@constants/COLORS';
import { createStyles } from '@utils/general/createStyles';

export const useWelcomeScreenStyle = createStyles((colors, isDark) => ({
  background: {
    flex: 1,
    backgroundColor: colors.background
  },
  container: {
    flex: 1
  },
  content: {
    paddingBottom: '10%'
  },
  scrollView: {
    height: '75%',
    paddingTop: '10%',
    overflow: 'visible'
  },
  scrollViewContainer: {
    flexGrow: 1
  },
  image: {
    marginTop: 20,
    width: '95%',
    height: 300,
    alignSelf: 'center'
  },
  footerContainer: {
    paddingHorizontal: 30,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  // Same height as HomeHeader so the buttons sit where they do on home
  header: {
    height: 55,
    paddingTop: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  titleText: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text
  },
  subtitleText: {
    marginTop: 20,
    paddingHorizontal: 40,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    textAlign: 'center',
    // White on dark, the beige-grey looks dull on the dark background
    color: isDark ? COLORS.WHITE : colors.textTertiary
  }
}));
