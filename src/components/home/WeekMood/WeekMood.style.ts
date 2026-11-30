import { createStyles } from '@utils/general/createStyles';

// The Mood tracker card, lined up with the chat photos
export const useWeekMoodStyle = createStyles((colors) => ({
  card: {
    marginHorizontal: 10,
    marginBottom: 15,
    padding: 12,
    borderRadius: 18,
    backgroundColor: colors.surface_200
  },
  titleRow: {
    marginBottom: 6,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between'
  },
  titleText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold'
  },
  countText: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '500'
  }
}));
