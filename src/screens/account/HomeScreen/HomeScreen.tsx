import React, { useCallback } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNotifications } from '@hooks/useNotifications';
import { useAppState } from '@hooks/useAppState';
import { useNavigation } from '@hooks/useNavigation';
import { HomeHeader } from '@components/home/HomeHeader/HomeHeader';
import { ShareButton } from '@components/home/ShareButton/ShareButton';
import { AnalyticsButton } from '@components/home/AnalyticsButton/AnalyticsButton';
import { TodayDate } from '@components/home/TodayDate/TodayDate';
import { ChatsList } from '@components/chats/ChatsList/ChatsList';
import { NotificationsService } from '@utils/general/NotificationsService';
import { MessagingService } from '@utils/general/MessagingService';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { HomeScreenStyle } from '@screens/account/HomeScreen/HomeScreen.style';

export const HomeScreen = (): React.JSX.Element => {
  useNotifications();
  const { top, bottom } = useSafeAreaInsets();
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.AccountStack);

  // The unread chats badge refreshes as the socket reconnects, invites have
  // no live event
  useAppState(() => {
    NotificationsService.getUnseenInvites();
    MessagingService.initMessaging().catch();
  });

  const onPressShare = useCallback(() => {
    navigateTo(AccountStackNavigatorEnum.ShareStack);
  }, [navigateTo]);

  const onPressAnalytics = useCallback(() => {
    navigateTo(AccountStackNavigatorEnum.AnalyticsScreen);
  }, [navigateTo]);

  const buttonsBottom = (bottom || 20) + 50;

  return (
    <View style={[HomeScreenStyle.container, { marginTop: top || 10 }]}>
      <HomeHeader />
      <ChatsList
        onRefresh={NotificationsService.getUnseenInvites}
        // The last chat scrolls clear of the share button
        contentContainerStyle={HomeScreenStyle.listContainer}
      />
      <View style={[HomeScreenStyle.buttonsRow, { bottom: buttonsBottom }]}>
        <AnalyticsButton onPress={onPressAnalytics} />
        <ShareButton onPress={onPressShare} />
      </View>
      {/* Under the buttons */}
      <TodayDate style={{ bottom: (bottom || 20) + 15 }} />
    </View>
  );
};
