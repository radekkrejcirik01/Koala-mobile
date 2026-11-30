import React, { useCallback } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProgressiveBlurView } from '@sbaiahmed1/react-native-blur';
import { useNotifications } from '@hooks/useNotifications';
import { useAppState } from '@hooks/useAppState';
import { useNavigation } from '@hooks/useNavigation';
import { useTheme } from '@hooks/useTheme';
import { HomeHeader } from '@components/home/HomeHeader/HomeHeader';
import { ShareButton } from '@components/home/ShareButton/ShareButton';
import { AnalyticsButton } from '@components/home/AnalyticsButton/AnalyticsButton';
import { ANALYTICS_BUTTON_SIZE } from '@components/home/AnalyticsButton/AnalyticsButton.style';
import { TodayDate } from '@components/home/TodayDate/TodayDate';
import { ChatsList } from '@components/chats/ChatsList/ChatsList';
import { NotificationsService } from '@utils/general/NotificationsService';
import { MessagingService } from '@utils/general/MessagingService';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { useHomeScreenStyle } from '@screens/account/HomeScreen/HomeScreen.style';

// The share button, keep in sync with its style
const BUTTON_SIZE = 68;

export const HomeScreen = (): React.JSX.Element => {
  useNotifications();
  const HomeScreenStyle = useHomeScreenStyle();
  const { top, bottom } = useSafeAreaInsets();
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.AccountStack);
  const { theme } = useTheme();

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
    <View style={[HomeScreenStyle.container, { marginTop: top || 10 }]}>
      <HomeHeader />
      <ChatsList
        onRefresh={NotificationsService.getUnseenInvites}
        header={<Text style={HomeScreenStyle.sectionTitle}>Chats</Text>}
        // The last chat scrolls clear of the share button
        contentContainerStyle={HomeScreenStyle.listContainer}
      />
      {/* Plain blur without a tint, so the chats stay visible under the
          buttons. The progressive view is used for that, the regular one
          tints on iOS. Taps go through */}
      <ProgressiveBlurView
        direction="blurredBottomClearTop"
        blurAmount={1}
        // Full strength behind the buttons, the part above them fades in so
        // there's no visible edge
        startOffset={0.7}
        reducedTransparencyFallbackColor={theme.colors.background}
        pointerEvents="none"
        style={[
          HomeScreenStyle.blur,
          { height: buttonsBottom + BUTTON_SIZE + 67 }
        ]}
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
      {/* Under the share button */}
      <TodayDate style={{ bottom: (bottom || 20) + 10 }} />
    </View>
  );
};
