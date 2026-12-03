import COLORS from '@constants/COLORS';
import { createStyles } from '@utils/general/createStyles';

export const useOnboardingLayoutStyle = createStyles((colors) => ({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  // Same height and padding as the sign up steps' header
  header: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  // As wide as Skip, so the dots stay centered
  headerSide: {
    minWidth: 46
  },
  dots: {
    flexDirection: 'row',
    gap: 6
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surface_200
  },
  dotActive: {
    width: 22,
    backgroundColor: COLORS.BUTTON_BLUE
  },
  skipText: {
    textAlign: 'right',
    fontSize: 15,
    fontWeight: '600',
    color: colors.textTertiary
  },
  content: {
    paddingTop: 24,
    paddingHorizontal: 24
  },
  title: {
    marginTop: 12,
    fontSize: 28,
    fontWeight: '800',
    color: colors.text
  },
  items: {
    marginTop: 28,
    gap: 20
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  itemIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  // A set color, without one Android draws the emoji see-through
  itemEmoji: {
    color: colors.text,
    fontSize: 24
  },
  itemTextView: {
    flex: 1,
    marginLeft: 14
  },
  itemTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text
  },
  itemText: {
    marginTop: 2,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '500',
    color: colors.textTertiary
  },
  footer: {
    paddingTop: 12,
    paddingHorizontal: 24
  },
  // Like the sign up steps' Continue
  button: {
    height: 54,
    borderRadius: 16
  },
  // Like the Log in screen's link to sign up
  login: {
    marginTop: 16,
    alignSelf: 'center'
  },
  loginText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.accent
  }
}));
