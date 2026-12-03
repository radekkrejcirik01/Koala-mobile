import React, { JSX } from 'react';
import { useNavigation } from '@hooks/useNavigation';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { LoginStackNavigatorEnum } from '@navigation/StackNavigators/login/LoginStackNavigator.enum';
import { OnboardingLayout } from '@components/login/OnboardingLayout/OnboardingLayout';
import { OnboardingItem } from '@components/login/OnboardingLayout/OnboardingLayout.props';
import COLORS from '@constants/COLORS';

const ITEMS: OnboardingItem[] = [
  {
    emoji: '❤️',
    tint: `${COLORS.EMOTION_MISERABLE}44`,
    title: 'Get support',
    text: 'Friends cheer you on with a tap'
  },
  {
    emoji: '📈',
    tint: `${COLORS.EMOTION_SUPER_GOOD}55`,
    title: 'See your patterns',
    text: 'Your moods by week, month and year'
  },
  {
    emoji: '🔒',
    tint: `${COLORS.PASTEL_BLUE}66`,
    title: 'Private by default',
    text: 'Only friends you add can see it'
  }
];

// Second onboarding page, why the app is good, then on to sign up or log in
export const OnboardingSupportScreen = (): JSX.Element => {
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.LoginStack);

  return (
    <OnboardingLayout
      step={2}
      totalSteps={2}
      title="Feel closer, every day"
      items={ITEMS}
      buttonTitle="Create account"
      onPressButton={() => navigateTo(LoginStackNavigatorEnum.SignUpNameScreen)}
      onPressLogin={() => navigateTo(LoginStackNavigatorEnum.LoginScreen)}
    />
  );
};
