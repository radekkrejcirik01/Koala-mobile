import { JSX } from 'react';
import { StyleProp, ViewStyle } from 'react-native';

export interface ChatsListProps {
  // Called on pull to refresh, along with reloading the chats
  onRefresh?: () => void;
  contentContainerStyle?: StyleProp<ViewStyle>;
  // Above the first chat, scrolls with the list
  header?: JSX.Element;
  // Height of a header floating over the top of the list
  topInset?: number;
}
