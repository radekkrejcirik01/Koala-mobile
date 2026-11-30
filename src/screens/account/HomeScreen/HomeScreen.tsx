import React, { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProgressiveBlurView } from '@sbaiahmed1/react-native-blur';
import { useNotifications } from '@hooks/useNotifications';
import { useAppState } from '@hooks/useAppState';
import { useNavigation } from '@hooks/useNavigation';
import { useTheme } from '@hooks/useTheme';
import { HomeHeader } from '@components/home/HomeHeader/HomeHeader';
import { ShareButton } from '@components/home/ShareButton/ShareButton';
import { WeekMood } from '@components/home/WeekMood/WeekMood';
import { ChatsList } from '@components/chats/ChatsList/ChatsList';
import { NotificationsService } from '@utils/general/NotificationsService';
import { MessagingService } from '@utils/general/MessagingService';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { useHomeScreenStyle } from '@screens/account/HomeScreen/HomeScreen.style';

// The share button, keep in sync with its style
const BUTTON_SIZE = 76;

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

  // Bumped on pull to refresh, so the week loads again too
  const [reloadKey, setReloadKey] = useState<number>(0);

  const onRefresh = useCallback(() => {
    NotificationsService.getUnseenInvites();
    setReloadKey((value) => value + 1);
  }, []);

  const onPressAnalytics = useCallback(() => {
    navigateTo(AccountStackNavigatorEnum.AnalyticsScreen);
  }, [navigateTo]);

  const onPressShare = useCallback(() => {
    navigateTo(AccountStackNavigatorEnum.ShareStack);
  }, [navigateTo]);

  const buttonsBottom = (bottom || 20) + 22;

  return (
    <View style={[HomeScreenStyle.container, { marginTop: top || 10 }]}>
      <HomeHeader />
      <ChatsList
        onRefresh={onRefresh}
        header={
          <>
            <WeekMood reloadKey={reloadKey} onPress={onPressAnalytics} />
            <Text style={HomeScreenStyle.sectionTitle}>Chats</Text>
          </>
        }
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
          { height: buttonsBottom + BUTTON_SIZE + 100 }
        ]}
      />
      <View style={[HomeScreenStyle.buttonsRow, { bottom: buttonsBottom }]}>
        <ShareButton onPress={onPressShare} />
      </View>
    </View>
  );
};
