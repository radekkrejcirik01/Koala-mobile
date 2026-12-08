import React, { useCallback } from 'react';
import { Platform, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProgressiveBlurView } from '@sbaiahmed1/react-native-blur';
import { useNotifications } from '@hooks/useNotifications';
import { useAppState } from '@hooks/useAppState';
import { useNavigation } from '@hooks/useNavigation';
import { useTheme } from '@hooks/useTheme';
import { useTabBarSpace } from '@hooks/useTabBarSpace';
import { HomeHeader } from '@components/home/HomeHeader/HomeHeader';
import { ShareButton } from '@components/home/ShareButton/ShareButton';
import {
  SHARE_PILL_HEIGHT,
  SHARE_PILL_WIDTH
} from '@components/home/ShareButton/ShareButton.style';
import { ButtonBlur } from '@components/home/ButtonBlur/ButtonBlur';
import { ChatsList } from '@components/chats/ChatsList/ChatsList';
import { NotificationsService } from '@utils/general/NotificationsService';
import { MessagingService } from '@utils/general/MessagingService';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { useHomeScreenStyle } from '@screens/account/HomeScreen/HomeScreen.style';

// The last chat scrolls clear of the share button
const LIST_BOTTOM = 140;
// How far the blur reaches around the bottom buttons
const BUTTON_BLUR = 16;
// HomeHeader's height without the safe area, keep in sync with its style.
// Known up front, so the list starts below the header on the first frame
const HEADER_HEIGHT = 75;

export const HomeScreen = (): React.JSX.Element => {
  useNotifications();
  const HomeScreenStyle = useHomeScreenStyle();
  const { top } = useSafeAreaInsets();
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.AccountStack);
  const { theme } = useTheme();
  const headerHeight = (top || 10) + HEADER_HEIGHT;

  // The unread chats badge refreshes as the socket reconnects, invites have
  // no live event
  useAppState(() => {
    NotificationsService.getUnseenInvites();
    MessagingService.initMessaging().catch();
  });

  const onPressShare = useCallback(() => {
    navigateTo(AccountStackNavigatorEnum.ShareStack);
  }, [navigateTo]);

  const tabBarSpace = useTabBarSpace();
  const buttonsBottom = tabBarSpace + 60;
  // The share button is centered
  const { width } = useWindowDimensions();
  const buttonsLeft = (width - SHARE_PILL_WIDTH) / 2;

  return (
    <View style={HomeScreenStyle.container}>
      <ChatsList
        onRefresh={NotificationsService.getUnseenInvites}
        // The last chat scrolls clear of the share button
        contentContainerStyle={[
          HomeScreenStyle.listContainer,
          { paddingBottom: LIST_BOTTOM + tabBarSpace }
        ]}
        topInset={headerHeight}
      />
      {/* A frosted bar the chats slide under, tinted with the background.
          The progressive view fully blurred with no fade, the regular one
          tints the background a different shade. Android's blur always adds
          a grey tint, so it gets a solid bar instead */}
      {Platform.OS === 'ios' ? (
        <ProgressiveBlurView
          blurAmount={5}
          startOffset={1}
          overlayColor={`${theme.colors.background}80`}
          reducedTransparencyFallbackColor={theme.colors.background}
          pointerEvents="none"
          style={[HomeScreenStyle.topBlur, { height: headerHeight }]}
        />
      ) : (
        <View
          pointerEvents="none"
          style={[
            HomeScreenStyle.topBlur,
            {
              height: headerHeight,
              backgroundColor: theme.colors.background
            }
          ]}
        />
      )}
      <View style={[HomeScreenStyle.header, { paddingTop: top || 10 }]}>
        <HomeHeader />
      </View>
      {/* A rounded blur around the share button, so it stays visible over
          the chats */}
      <ButtonBlur
        size={SHARE_PILL_HEIGHT}
        width={SHARE_PILL_WIDTH}
        radius={SHARE_PILL_HEIGHT / 2}
        spread={BUTTON_BLUR}
        style={{
          left: buttonsLeft - BUTTON_BLUR,
          bottom: buttonsBottom - BUTTON_BLUR
        }}
      />
      <View
        style={[
          HomeScreenStyle.buttonsRow,
          { left: buttonsLeft, bottom: buttonsBottom }
        ]}
      >
        <ShareButton onPress={onPressShare} label="Share" />
      </View>
    </View>
  );
};
