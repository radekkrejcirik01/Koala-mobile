import React, { JSX } from 'react';
import { Platform, TouchableOpacity } from 'react-native';
import { LiquidGlassView } from '@sbaiahmed1/react-native-blur';
import { useNavigation } from '@hooks/useNavigation';
import { useTheme } from '@hooks/useTheme';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { Icon } from '@components/general/Icon/Icon';
import { IconEnum } from '@components/general/Icon/Icon.enum';
import { useBackButtonStyle } from '@components/general/BackButton/BackButton.style';

export const BackButton = (): JSX.Element => {
  const BackButtonStyle = useBackButtonStyle();
  const { theme, isDark } = useTheme();
  const { navigateBack } = useNavigation(RootStackNavigatorEnum.AccountStack);

  // The grey arrow looks muddy on the dark background
  const color = isDark ? theme.colors.text : undefined;

  // Liquid Glass like the tab bar and the chat input. Android's blur adds a
  // grey tint, so it keeps the translucent circle
  if (Platform.OS === 'ios') {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        hitSlop={15}
        onPress={navigateBack}
        style={BackButtonStyle.glassContainer}
      >
        {/* Behind the arrow, so the native view doesn't shift it */}
        <LiquidGlassView
          glassType="regular"
          reducedTransparencyFallbackColor={theme.colors.bubble}
          style={BackButtonStyle.glass}
        />
        <Icon
          name={IconEnum.BACK}
          size={23}
          color={color}
          style={BackButtonStyle.glassIcon}
        />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      hitSlop={15}
      onPress={navigateBack}
      style={BackButtonStyle.container}
    >
      <Icon
        name={IconEnum.BACK}
        size={23}
        color={color}
        style={BackButtonStyle.icon}
      />
    </TouchableOpacity>
  );
};
