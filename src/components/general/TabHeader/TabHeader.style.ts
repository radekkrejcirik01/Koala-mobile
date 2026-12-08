import { createStyles } from '@utils/general/createStyles';

export const useTabHeaderStyle = createStyles((colors) => ({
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
    minHeight: 45,
    flexDirection: 'row',
    alignItems: 'center'
  },
  rightSide: {
    justifyContent: 'flex-end'
  },
  titleText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold'
  }
}));
