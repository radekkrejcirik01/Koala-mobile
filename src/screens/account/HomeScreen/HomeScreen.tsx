import React, { useCallback } from 'react';
import { Platform, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProgressiveBlurView } from '@sbaiahmed1/react-native-blur';
import { useNotifications } from '@hooks/useNotifications';
import { useAppState } from '@hooks/useAppState';
import { useNavigation } from '@hooks/useNavigation';
import { useTheme } from '@hooks/useTheme';
import { HomeHeader } from '@components/home/HomeHeader/HomeHeader';
import { ShareButton } from '@components/home/ShareButton/ShareButton';
import { AnalyticsButton } from '@components/home/AnalyticsButton/AnalyticsButton';
import { ButtonBlur } from '@components/home/ButtonBlur/ButtonBlur';
import { ANALYTICS_BUTTON_SIZE } from '@components/home/AnalyticsButton/AnalyticsButton.style';
import { ChatsList } from '@components/chats/ChatsList/ChatsList';
import { NotificationsService } from '@utils/general/NotificationsService';
import { MessagingService } from '@utils/general/MessagingService';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { useHomeScreenStyle } from '@screens/account/HomeScreen/HomeScreen.style';

// The share button, keep in sync with its style
const BUTTON_SIZE = 68;
// How far the blur reaches around the bottom buttons
const BUTTON_BLUR = 16;
// HomeHeader's height without the safe area, keep in sync with its style.
// Known up front, so the list starts below the header on the first frame
const HEADER_HEIGHT = 75;

export const HomeScreen = (): React.JSX.Element => {
  useNotifications();
  const HomeScreenStyle = useHomeScreenStyle();
  const { top, bottom } = useSafeAreaInsets();
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.AccountStack);
  const { theme } = useTheme();
  const headerHeight = (top || 10) + HEADER_HEIGHT;

  // The unread chats badge refreshes as the socket reconnects, invites have
  // no live event
  useAppState(() => {
    NotificationsService.getUnseenInvites();
    MessagingService.initMessaging().catch();
  });

  const onPressAnalytics = useCallback(() => {
    navigateTo(AccountStackNavigatorEnum.AnalyticsScreen);
  }, [navigateTo]);

  const onPressShare = useCallback(() => {
    navigateTo(AccountStackNavigatorEnum.ShareStack);
  }, [navigateTo]);

  const buttonsBottom = (bottom || 20) + 60;

  return (
    <View style={HomeScreenStyle.container}>
      <ChatsList
        onRefresh={NotificationsService.getUnseenInvites}
        header={<Text style={HomeScreenStyle.sectionTitle}>Chats</Text>}
        // The last chat scrolls clear of the share button
        contentContainerStyle={HomeScreenStyle.listContainer}
        topInset={headerHeight}
      />
      {/* A frosted bar the chats slide under, tinted with the background.
          The progressive view fully blurred with no fade, the regular one
          tints the background a different shade. Android's blur always adds
          a grey tint, so it gets a see-through bar instead */}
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
              backgroundColor: `${theme.colors.background}d9`
            }
          ]}
        />
      )}
      <View style={[HomeScreenStyle.header, { paddingTop: top || 10 }]}>
        <HomeHeader />
      </View>
      {/* Rounded blurs around the bottom buttons, so they stay visible over
          the chats */}
      <ButtonBlur
        size={ANALYTICS_BUTTON_SIZE}
        radius={24}
        spread={BUTTON_BLUR}
        style={{
          left: 30 - BUTTON_BLUR,
          bottom:
            buttonsBottom +
            (BUTTON_SIZE - ANALYTICS_BUTTON_SIZE) / 2 -
            BUTTON_BLUR
        }}
      />
      <ButtonBlur
        size={BUTTON_SIZE}
        radius={BUTTON_SIZE / 2}
        spread={BUTTON_BLUR}
        style={{ right: 30 - BUTTON_BLUR, bottom: buttonsBottom - BUTTON_BLUR }}
      />
      {/* Bottom left, centered on the bigger share button */}
      <AnalyticsButton
        onPress={onPressAnalytics}
        style={[
          HomeScreenStyle.analyticsButton,
          { bottom: buttonsBottom + (BUTTON_SIZE - ANALYTICS_BUTTON_SIZE) / 2 }
        ]}
      />
      <View style={[HomeScreenStyle.buttonsRow, { bottom: buttonsBottom }]}>
        <ShareButton onPress={onPressShare} />
      </View>
    </View>
  );
};
