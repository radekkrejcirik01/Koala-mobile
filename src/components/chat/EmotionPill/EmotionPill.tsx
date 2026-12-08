import React, { JSX } from 'react';
import { Text, View } from 'react-native';
import { EmotionPillProps } from '@components/chat/EmotionPill/EmotionPill.props';
import { useEmotionMessageItemStyle } from '@components/chat/EmotionMessageItem/EmotionMessageItem.style';

// The emotion badge of a chat emotion, also lifted above the chat when it's
// tapped to send support
export const EmotionPill = ({
  emotion,
  text,
  white,
  ringColor,
  ringless,
  textWidth,
  onTextLayout,
  onTextSize
}: EmotionPillProps): JSX.Element => {
  const EmotionMessageItemStyle = useEmotionMessageItemStyle();

  return (
    <View
      style={[
        EmotionMessageItemStyle.badgeOuter,
        !!ringColor && { backgroundColor: ringColor },
        ringless && EmotionMessageItemStyle.badgeOuterRingless,
        white && EmotionMessageItemStyle.badgeOuterWhite
      ]}
    >
      <View
        style={[
          EmotionMessageItemStyle.badge,
          white && EmotionMessageItemStyle.badgeWhite
        ]}
      >
        {!!emotion && (
          <Text style={EmotionMessageItemStyle.emojiText}>{emotion}</Text>
        )}
        <Text
          style={[
            EmotionMessageItemStyle.messageText,
            white && EmotionMessageItemStyle.messageTextWhite,
            textWidth !== undefined && { width: textWidth }
          ]}
          onTextLayout={onTextLayout}
          onLayout={onTextSize}
        >
          {text}
        </Text>
      </View>
    </View>
  );
};
