import { createStyles } from '@utils/general/createStyles';

export const useMoodDaysStyle = createStyles((colors) => ({
  container: {
    flexDirection: 'row'
  },
  day: {
    flex: 1,
    alignItems: 'center'
  },
  // Same height for an emoji and an empty day, so the labels line up
  moodView: {
    height: 28,
    justifyContent: 'center'
  },
  emojiText: {
    fontSize: 22
  },
  // An empty slot the size of an emoji
  emptyCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.surface_300
  },
  labelText: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary
  },
  todayText: {
    color: colors.text,
    fontWeight: '700'
  }
}));
