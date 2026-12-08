import React, { JSX } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { HapticFeedbackTypes, trigger } from 'react-native-haptic-feedback';
import { useNavigation } from '@hooks/useNavigation';
import { HomeHeaderStyle } from '@components/home/HomeHeader/HomeHeader.style';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { ReducerProps } from '@store/index/index.props';
import { TabHeader } from '@components/general/TabHeader/TabHeader';
import { ProfilePhoto } from '@components/general/ProfilePhoto/ProfilePhoto';
import { Icon } from '@components/general/Icon/Icon';
import { IconEnum } from '@components/general/Icon/Icon.enum';
import { InvitesBadge } from '@components/home/InvitesBadge/InvitesBadge';
import COLORS from '@constants/COLORS';

export const HomeHeader = (): JSX.Element => {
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
            style={HomeHeaderStyle.addFriendsView}
          >
            <Icon name={IconEnum.ADD_FRIEND} size={20} color={COLORS.BLACK} />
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
