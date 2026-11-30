import React, { JSX } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { HapticFeedbackTypes, trigger } from 'react-native-haptic-feedback';
import { useNavigation } from '@hooks/useNavigation';
import { useHomeHeaderStyle } from '@components/home/HomeHeader/HomeHeader.style';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { ReducerProps } from '@store/index/index.props';
import { ProfilePhoto } from '@components/general/ProfilePhoto/ProfilePhoto';
import { Icon } from '@components/general/Icon/Icon';
import { IconEnum } from '@components/general/Icon/Icon.enum';
import { InvitesBadge } from '@components/home/InvitesBadge/InvitesBadge';
import COLORS from '@constants/COLORS';

export const HomeHeader = (): JSX.Element => {
  const HomeHeaderStyle = useHomeHeaderStyle();
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.AccountStack);

  const { name, profilePhoto } = useSelector(
    (state: ReducerProps) => state.user.user
  );

  const onPressFriends = () => {
    trigger(HapticFeedbackTypes.impactLight);
    navigateTo(AccountStackNavigatorEnum.FriendsScreen);
  };

  const onPressProfile = () => {
    trigger(HapticFeedbackTypes.impactLight);
    navigateTo(AccountStackNavigatorEnum.ProfileScreen);
  };

  return (
    <View style={HomeHeaderStyle.container}>
      <View style={HomeHeaderStyle.side}>
        <View style={HomeHeaderStyle.addFriendsContainer}>
          <TouchableOpacity
            onPress={onPressFriends}
            activeOpacity={0.8}
            style={HomeHeaderStyle.addFriendsView}
          >
            <Icon name={IconEnum.ADD_FRIEND} size={20} color={COLORS.BLACK} />
          </TouchableOpacity>
          <InvitesBadge />
        </View>
      </View>
      <Image
        source={require('@assets/images/koala.png')}
        style={HomeHeaderStyle.logo}
        accessibilityLabel="Koala"
      />
      <View style={[HomeHeaderStyle.side, HomeHeaderStyle.profileSide]}>
        <ProfilePhoto
          name={name}
          photo={profilePhoto}
          size={45}
          onPhotoPress={onPressProfile}
        />
      </View>
    </View>
  );
};
