import React, { JSX, useCallback } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { HapticFeedbackTypes, trigger } from 'react-native-haptic-feedback';
import { ShareButtonProps } from '@components/home/ShareButton/ShareButton.props';
import { ShareButtonStyle } from '@components/home/ShareButton/ShareButton.style';
import { EmotionIcon } from '@components/emotions/EmotionIcon/EmotionIcon';

export const ShareButton = ({
  onPress,
  label,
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
      style={[
        ShareButtonStyle.container,
        !!label && ShareButtonStyle.pill,
        style
      ]}
    >
      {!!label && <Text style={ShareButtonStyle.label}>{label}</Text>}
      <EmotionIcon size={label ? 42 : 44} />
    </TouchableOpacity>
  );
};
