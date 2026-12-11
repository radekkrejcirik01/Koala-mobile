import { StyleSheet } from 'react-native';
import { createStyles } from '@utils/general/createStyles';

export const useChatHeaderStyle = createStyles((colors) => ({
  container: {
    // With the back button's own 5 margin, 15 from the edge
    paddingLeft: 10,
    // With the buttons' own 5 margin, 15 from the edges
    paddingRight: 10,
    // Starts as far below the safe area as the Chats screen header
    paddingTop: 4,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  centerRow: {
    // A long name gives way to the emotion button
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  contentContainer: {
    marginLeft: 18,
    flexDirection: 'row',
    alignItems: 'center'
  },
  acronym: {
    borderRadius: 25
  },
  namesView: {
    marginLeft: 10
  },
  nameText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600'
  },
  usernameText: {
    fontSize: 12,
    color: colors.textSecondary
  },
  // As big as the back button, as far from the edge
  emotionButton: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5
  },
  emotionGlass: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 23
  }
}));
