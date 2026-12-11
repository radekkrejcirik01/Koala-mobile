import React, { JSX } from 'react';
import { Platform, TouchableOpacity, View } from 'react-native';
import { LiquidGlassView } from '@sbaiahmed1/react-native-blur';
import { useSelector } from 'react-redux';
import { HapticFeedbackTypes, trigger } from 'react-native-haptic-feedback';
import { useNavigation } from '@hooks/useNavigation';
import { useTheme } from '@hooks/useTheme';
import { HomeHeaderStyle } from '@components/home/HomeHeader/HomeHeader.style';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { ReducerProps } from '@store/index/index.props';
import { TabHeader } from '@components/general/TabHeader/TabHeader';
import { ProfilePhoto } from '@components/general/ProfilePhoto/ProfilePhoto';
import { AddFriendIcon } from '@components/friends/AddFriendIcon/AddFriendIcon';
import { InvitesBadge } from '@components/home/InvitesBadge/InvitesBadge';

export const HomeHeader = (): JSX.Element => {
  const { theme } = useTheme();
  const isGlass = Platform.OS === 'ios';
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.AccountStack);

  const { name, profilePhoto } = useSelector(
    (state: ReducerProps) => state.user.user
  );

  const onPressProfile = () => {
    trigger(HapticFeedbackTypes.impactLight);
    // Profile is a tab, next to this one
    navigateTo(AccountStackNavigatorEnum.MainTabs, {
      screen: AccountStackNavigatorEnum.ProfileScreen
    });
  };

  const onPressFriends = () => {
    trigger(HapticFeedbackTypes.impactLight);
    navigateTo(AccountStackNavigatorEnum.FriendsScreen);
  };

  return (
    <TabHeader
      title="Chats"
      leftComponent={
        <View>
          <TouchableOpacity
            onPress={onPressFriends}
            activeOpacity={0.8}
            accessibilityLabel="Friends"
            style={
              isGlass
                ? HomeHeaderStyle.addFriendsGlassView
                : HomeHeaderStyle.addFriendsView
            }
          >
            {/* Liquid Glass like the tab bar, Android's blur adds a grey
                tint, so it keeps the white circle */}
            {isGlass && (
              <LiquidGlassView
                glassType="regular"
                reducedTransparencyFallbackColor={theme.colors.bubble}
                style={HomeHeaderStyle.glass}
              />
            )}
            <AddFriendIcon size={34} />
          </TouchableOpacity>
          <InvitesBadge />
        </View>
      }
      rightComponent={
        <ProfilePhoto
          name={name}
          photo={profilePhoto}
          size={45}
          onPhotoPress={onPressProfile}
        />
      }
    />
  );
};
