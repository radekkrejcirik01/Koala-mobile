export interface OnboardingItem {
  emoji: string;
  // Behind the emoji, a see-through color so it works in both themes
  tint: string;
  title: string;
  text: string;
}

export interface OnboardingLayoutProps {
  // Which of the onboarding pages this is, from 1
  step: number;
  totalSteps: number;
  title: string;
  items: OnboardingItem[];
  buttonTitle: string;
  onPressButton: () => void;
  // Goes straight to sign up, hidden on the last page
  onPressSkip?: () => void;
  // A link under the button to log in instead
  onPressLogin?: () => void;
}
