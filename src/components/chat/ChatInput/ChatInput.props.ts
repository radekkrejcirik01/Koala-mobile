import { RefObject } from 'react';
import { LayoutChangeEvent, TextInput } from 'react-native';

export interface ChatInputProps {
  message: string;
  onChangeText: (value: string) => void;
  onPressSend: () => void;
  inputRef: RefObject<TextInput>;
  onFocus: () => void;
  // The chat theme's color, the app's default when not set
  sendButtonColor?: string;
  // The message being replied to, shown above the input
  reply?: { name: string; text: string };
  onCancelReply: () => void;
  // The bar's height, the list leaves room for it
  onLayout?: (event: LayoutChangeEvent) => void;
}
