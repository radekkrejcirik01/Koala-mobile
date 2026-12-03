import React, { JSX } from 'react';
import { useNavigation } from '@hooks/useNavigation';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { LoginStackNavigatorEnum } from '@navigation/StackNavigators/login/LoginStackNavigator.enum';
import { OnboardingLayout } from '@components/login/OnboardingLayout/OnboardingLayout';
import { OnboardingItem } from '@components/login/OnboardingLayout/OnboardingLayout.props';
import COLORS from '@constants/COLORS';

const ITEMS: OnboardingItem[] = [
  {
    emoji: '😌',
    tint: `${COLORS.EMOTION_GOOD}55`,
    title: 'Pick your mood',
    text: 'Swipe through five feelings'
  },
  {
    emoji: '✏️',
    tint: `${COLORS.EMOTION_MEH}66`,
    title: 'Add a few words',
    text: 'Only if you want to'
  },
  {
    emoji: '💬',
    tint: `${COLORS.PASTEL_PURPLE}77`,
    title: 'Send it to friends',
    text: 'It lands right in your chat'
  }
];

// First onboarding page, the app opens on it when logged out, what the app does
export const OnboardingShareScreen = (): JSX.Element => {
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.LoginStack);

  return (
    <OnboardingLayout
      step={1}
      totalSteps={2}
      title="Share how you feel"
      items={ITEMS}
      buttonTitle="Continue"
      onPressButton={() =>
        navigateTo(LoginStackNavigatorEnum.OnboardingSupportScreen)
      }
      onPressSkip={() => navigateTo(LoginStackNavigatorEnum.SignUpNameScreen)}
    />
  );
};
