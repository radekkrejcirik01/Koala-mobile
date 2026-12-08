import React, { ReactNode } from 'react';
import {
  Platform,
  Text,
  TextInput,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';
import { LiquidGlassView } from '@sbaiahmed1/react-native-blur';
import { useTheme } from '@hooks/useTheme';
import { Icon } from '@components/general/Icon/Icon';
import { IconEnum } from '@components/general/Icon/Icon.enum';
import { useChatInputStyle } from '@components/chat/ChatInput/ChatInput.style';
import { ChatInputProps } from '@components/chat/ChatInput/ChatInput.props';
import COLORS from '@constants/COLORS';

// Liquid Glass like the tab bar, the messages show through as they scroll
// under. Android's blur adds a grey tint, so it gets a solid pill
const Glass = ({
  style,
  children
}: {
  style: StyleProp<ViewStyle>;
  children: ReactNode;
}): React.JSX.Element => {
  const { colors } = useTheme().theme;

  return Platform.OS === 'ios' ? (
    <LiquidGlassView
      glassType="regular"
      isInteractive={false}
      reducedTransparencyFallbackColor={colors.bubble}
      style={style}
    >
      {children}
    </LiquidGlassView>
  ) : (
    <View style={[style, { backgroundColor: colors.bubble }]}>{children}</View>
  );
};

export const ChatInput = ({
  message,
  onChangeText,
  onPressSend,
  inputRef,
  onFocus,
  sendButtonColor,
  reply,
  onCancelReply,
  onLayout
}: ChatInputProps): React.JSX.Element => {
  const ChatInputStyle = useChatInputStyle();
  const theme = useTheme();

  // No bar behind, only the pills float over the messages
  return (
    <View onLayout={onLayout} pointerEvents="box-none">
      {!!reply && (
        <Glass style={ChatInputStyle.replyContainer}>
          <View
            style={[
              ChatInputStyle.replyView,
              !!sendButtonColor && { borderLeftColor: sendButtonColor }
            ]}
          >
            <Text
              numberOfLines={1}
              style={[
                ChatInputStyle.replyName,
                { color: theme.theme.colors.text }
              ]}
            >
              Replying to {reply.name}
            </Text>
            <Text numberOfLines={1} style={ChatInputStyle.replyText}>
              {reply.text}
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.5}
            hitSlop={10}
            onPress={onCancelReply}
            accessibilityLabel="Cancel reply"
          >
            <Text style={ChatInputStyle.replyCancelText}>✕</Text>
          </TouchableOpacity>
        </Glass>
      )}
      <Glass style={ChatInputStyle.inputGlass}>
        <TouchableOpacity
          activeOpacity={1}
          hitSlop={20}
          onPress={() => inputRef.current.focus()}
          style={ChatInputStyle.inputView}
        >
          <TextInput
            ref={inputRef}
            autoCorrect={false}
            multiline
            onFocus={onFocus}
            placeholder="Message..."
            // The glass shows the chat theme's color through, the usual
            // placeholder grey gets lost on it
            placeholderTextColor={theme.theme.colors.textSecondary}
            value={message}
            onChangeText={onChangeText}
            // The chat theme's color, like the send button
            selectionColor={sendButtonColor ?? COLORS.PURPLE}
            style={[ChatInputStyle.input, { color: theme.theme.colors.text }]}
          />
          <TouchableOpacity
            activeOpacity={0.5}
            disabled={!message.trim()}
            hitSlop={10}
            onPress={onPressSend}
            style={[
              ChatInputStyle.sendButtonView,
              !!sendButtonColor && { backgroundColor: sendButtonColor }
            ]}
          >
            <Icon
              name={IconEnum.SEND}
              size={22}
              style={ChatInputStyle.sendButtonIcon}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </Glass>
    </View>
  );
};
