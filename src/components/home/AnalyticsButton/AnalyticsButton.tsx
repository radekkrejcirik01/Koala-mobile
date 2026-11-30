import React, { JSX, useCallback } from 'react';
import { TouchableOpacity } from 'react-native';
import { HapticFeedbackTypes, trigger } from 'react-native-haptic-feedback';
import { AnalyticsButtonProps } from '@components/home/AnalyticsButton/AnalyticsButton.props';
import { AnalyticsButtonStyle } from '@components/home/AnalyticsButton/AnalyticsButton.style';
import { Icon } from '@components/general/Icon/Icon';
import { IconEnum } from '@components/general/Icon/Icon.enum';
import COLORS from '@constants/COLORS';

export const AnalyticsButton = ({
  onPress,
  style
}: AnalyticsButtonProps): JSX.Element => {
  const onButtonPress = useCallback(() => {
    trigger(HapticFeedbackTypes.impactLight);
    onPress();
  }, [onPress]);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onButtonPress}
      accessibilityLabel="Mood tracker"
      style={[AnalyticsButtonStyle.container, style]}
    >
      <Icon name={IconEnum.STATS} size={22} color={COLORS.BLACK} />
    </TouchableOpacity>
  );
};
