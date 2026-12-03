import React, { JSX } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@hooks/useNavigation';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { LoginStackNavigatorEnum } from '@navigation/StackNavigators/login/LoginStackNavigator.enum';
import { useWelcomeScreenStyle } from '@screens/login/WelcomeScreen/WelcomeScreen.style';
import { HomeButton } from '@components/home/HomeButton/HomeButton';
import { useTheme } from '@hooks/useTheme';
import { getIllustration } from '@functions/getIllustration';

// Previews the home screen: same layout, with Sign up / Log in as the buttons
export const WelcomeScreen = (): JSX.Element => {
  const WelcomeScreenStyle = useWelcomeScreenStyle();
  const { isDark } = useTheme();
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.LoginStack);
  const { top } = useSafeAreaInsets();

  return (
    <View style={WelcomeScreenStyle.background}>
      <View style={[WelcomeScreenStyle.container, { marginTop: top || 10 }]}>
        <Animated.View
          entering={FadeIn.duration(500)}
          style={WelcomeScreenStyle.header}
        >
          <Text style={WelcomeScreenStyle.titleText}>Koala</Text>
        </Animated.View>
        <View style={WelcomeScreenStyle.content}>
          <ScrollView
            style={WelcomeScreenStyle.scrollView}
            contentContainerStyle={WelcomeScreenStyle.scrollViewContainer}
          >
            <Animated.View entering={FadeIn.duration(700)}>
              <Image
                source={getIllustration(isDark)}
                style={WelcomeScreenStyle.image}
                resizeMode="contain"
              />
              <Text style={WelcomeScreenStyle.subtitleText}>
                Share how you feel with your friends
              </Text>
            </Animated.View>
          </ScrollView>
          <Animated.View
            entering={FadeInDown.duration(500).delay(200)}
            style={WelcomeScreenStyle.footerContainer}
          >
            <HomeButton
              text="Sign up"
              onPress={() =>
                navigateTo(LoginStackNavigatorEnum.OnboardingShareScreen)
              }
            />
            <HomeButton
              text="Log in"
              onPress={() => navigateTo(LoginStackNavigatorEnum.LoginScreen)}
            />
          </Animated.View>
        </View>
      </View>
    </View>
  );
};
