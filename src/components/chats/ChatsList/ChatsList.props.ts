import { StyleProp, ViewStyle } from 'react-native';

export interface ChatsListProps {
  // Called on pull to refresh, along with reloading the chats
  onRefresh?: () => void;
  contentContainerStyle?: StyleProp<ViewStyle>;
}
