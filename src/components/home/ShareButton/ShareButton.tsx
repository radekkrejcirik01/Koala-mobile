import React, { JSX, useCallback } from 'react';
import { TouchableOpacity } from 'react-native';
import { HapticFeedbackTypes, trigger } from 'react-native-haptic-feedback';
import { ShareButtonProps } from '@components/home/ShareButton/ShareButton.props';
import { ShareButtonStyle } from '@components/home/ShareButton/ShareButton.style';
import { EmotionIcon } from '@components/emotions/EmotionIcon/EmotionIcon';

export const ShareButton = ({
  onPress,
  style
}: ShareButtonProps): JSX.Element => {
  const onButtonPress = useCallback(() => {
    trigger(HapticFeedbackTypes.impactMedium);
    onPress();
  }, [onPress]);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onButtonPress}
      accessibilityLabel="Share emotion"
      style={[ShareButtonStyle.container, style]}
    >
      <EmotionIcon size={44} />
    </TouchableOpacity>
  );
};
