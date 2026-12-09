import React, { JSX } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackButton } from '@components/general/BackButton/BackButton';
import { Button } from '@components/general/Button/Button';
import { EmotionIcon } from '@components/emotions/EmotionIcon/EmotionIcon';
import { OnboardingLayoutProps } from '@components/login/OnboardingLayout/OnboardingLayout.props';
import { useOnboardingLayoutStyle } from '@components/login/OnboardingLayout/OnboardingLayout.style';

// Explains the app before sign up: the buddy, a title and a few short points
export const OnboardingLayout = ({
  step,
  totalSteps,
  title,
  items,
  buttonTitle,
  onPressButton,
  onPressSkip,
  onPressLogin
}: OnboardingLayoutProps): JSX.Element => {
  const OnboardingLayoutStyle = useOnboardingLayoutStyle();
  const { top, bottom } = useSafeAreaInsets();

  return (
    <View style={[OnboardingLayoutStyle.container, { paddingTop: top }]}>
      <View style={OnboardingLayoutStyle.header}>
        {/* The first page opens the app, there's nothing to go back to */}
        <View style={OnboardingLayoutStyle.headerSide}>
          {step > 1 && <BackButton />}
        </View>
        <View style={OnboardingLayoutStyle.dots}>
          {Array.from({ length: totalSteps }, (_, index) => (
            <View
              key={index}
              style={[
                OnboardingLayoutStyle.dot,
                index + 1 === step && OnboardingLayoutStyle.dotActive
              ]}
            />
          ))}
        </View>
        <View style={OnboardingLayoutStyle.headerSide}>
          {!!onPressSkip && (
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={15}
              onPress={onPressSkip}
            >
              <Text style={OnboardingLayoutStyle.skipText}>Skip</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={OnboardingLayoutStyle.content}
      >
        <Animated.View entering={FadeInDown.duration(400)}>
          <EmotionIcon size={72} />
          <Text style={OnboardingLayoutStyle.title}>{title}</Text>
        </Animated.View>
        <View style={OnboardingLayoutStyle.items}>
          {items.map((item, index) => (
            // One after another, after the title
            <Animated.View
              key={item.title}
              entering={FadeInDown.duration(400).delay(150 + index * 100)}
              style={OnboardingLayoutStyle.item}
            >
              <View
                style={[
                  OnboardingLayoutStyle.itemIcon,
                  { backgroundColor: item.tint }
                ]}
              >
                <Text style={OnboardingLayoutStyle.itemEmoji}>
                  {item.emoji}
                </Text>
              </View>
              <View style={OnboardingLayoutStyle.itemTextView}>
                <Text style={OnboardingLayoutStyle.itemTitle}>
                  {item.title}
                </Text>
                <Text style={OnboardingLayoutStyle.itemText}>{item.text}</Text>
              </View>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
      <View
        style={[
          OnboardingLayoutStyle.footer,
          { paddingBottom: Math.max(bottom, 16) }
        ]}
      >
        <Button
          title={buttonTitle}
          onPress={onPressButton}
          style={OnboardingLayoutStyle.button}
        />
        {!!onPressLogin && (
          <TouchableOpacity
            activeOpacity={0.7}
            hitSlop={10}
            onPress={onPressLogin}
            style={OnboardingLayoutStyle.login}
          >
            <Text style={OnboardingLayoutStyle.loginText}>Login</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
