import { ChatInterface } from '@interfaces/general.interface';
import { MessageType } from '@enums/MessageType';
import { ChatActivityType } from '@enums/ChatActivityType';
import { getShortMessage } from '@functions/getShortMessage';
import { getFriendName } from '@functions/getFriendName';

export function getChatPreview(chat: ChatInterface, userId: number): string {
  const { type, userId: activityUserId, message } = chat.lastActivity;

  // A chat without messages, made by accepting an invite or after its only
  // message was deleted
  if (message.id === 0) {
    return "You're now friends. Say hi 👋";
  }

  const outbound = activityUserId === userId;
  const text =
    message.type === MessageType.Emotion
      ? [message.emotion, message.message].filter(Boolean).join(' ')
      : message.message;

  if (type === ChatActivityType.Reaction) {
    const who = outbound ? 'You' : getFriendName(chat.friend);

    // A reaction on an emotion is support
    return message.type === MessageType.Emotion
      ? `${who} sent support 🫶 to "${getShortMessage(text)}"`
      : `${who} reacted ${message.reaction} to "${getShortMessage(text)}"`;
  }

  return `${outbound ? 'You: ' : ''}${getShortMessage(text)}`;
}
