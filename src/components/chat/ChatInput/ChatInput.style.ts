import COLORS from '@constants/COLORS';
import { createStyles } from '@utils/general/createStyles';

export const useChatInputStyle = createStyles((colors) => ({
  // Lined up with the list's edges, so the pill and the bubbles share them
  // while scrolling under it
  inputGlass: {
    marginLeft: 14,
    marginRight: 8,
    marginBottom: 7,
    borderRadius: 22,
    overflow: 'hidden'
  },
  inputView: {
    // The smallest comfortable tap height, close to a one line message
    minHeight: 44,
    paddingVertical: 6,
    paddingLeft: 16,
    // Keeps the send button 21 from the screen edge
    paddingRight: 13,
    flexDirection: 'row',
    alignItems: 'center'
  },
  input: {
    color: colors.text,
    flex: 1,
    paddingLeft: 2,
    paddingRight: 20,
    paddingTop: 2,
    paddingBottom: 2,
    fontSize: 16
  },
  sendButtonView: {
    padding: 5,
    borderRadius: 20,
    // Same as the own message bubbles
    backgroundColor: COLORS.PURPLE
  },
  // A glass card above the input pill, with the same edges
  replyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 14,
    marginRight: 8,
    marginBottom: 6,
    paddingVertical: 8,
    paddingLeft: 12,
    paddingRight: 14,
    borderRadius: 18,
    overflow: 'hidden'
  },
  replyView: {
    flex: 1,
    paddingVertical: 4,
    paddingLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.PURPLE
  },
  replyName: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '600'
  },
  replyText: {
    marginTop: 2,
    fontSize: 14,
    lineHeight: 19,
    color: colors.textSecondary
  },
  replyCancelText: {
    marginLeft: 16,
    fontSize: 18,
    color: colors.textSecondary
  },
  sendButtonIcon: {
    right: -1
  }
}));
