import { StyleSheet } from 'react-native';
import { createStyles } from '@utils/general/createStyles';

export const useThemeSelectStyle = createStyles((colors) => ({
  container: {
    flexGrow: 1,
    paddingHorizontal: 16
  },
  // Like ProfileSection's title, lined up with the cards' content
  sectionTitle: {
    marginTop: 26,
    marginBottom: 8,
    marginHorizontal: 14,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.textSecondary
  },
  appearanceCard: {
    borderRadius: 14,
    overflow: 'hidden'
  },
  appearanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 14,
    paddingVertical: 15,
    paddingRight: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.surface_300
  },
  noBorder: {
    borderBottomWidth: 0
  },
  appearanceName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '500'
  },
  appearanceCheck: {
    color: colors.accent,
    fontSize: 17,
    fontWeight: '700'
  }
}));
