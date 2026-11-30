import { createStyles } from '@utils/general/createStyles';

// Muted so it does not compete with the share button

export const useTodayDateStyle = createStyles((colors) => ({
  text: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingHorizontal: 30,
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '500'
  }
}));
