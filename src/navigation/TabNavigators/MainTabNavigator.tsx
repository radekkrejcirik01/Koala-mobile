import React, { JSX } from 'react';
import { Image, ImageSourcePropType, Platform, StyleSheet } from 'react-native';
import { ParamListBase } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import { useTheme } from '@hooks/useTheme';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { HomeScreen } from '@screens/account/HomeScreen/HomeScreen';
import { AnalyticsScreen } from '@screens/account/AnalyticsScreen/AnalyticsScreen';
import { ProfileScreen } from '@screens/account/ProfileScreen/ProfileScreen';
// Analytics is the share button's buddy (EmotionIcon), the others Apple emoji
// rendered from the Apple Color Emoji font. The same in both states, only
// the label shows the open tab
import Mood from '@assets/images/tabs/mood.png';
import Chats from '@assets/images/tabs/chats.png';
import Profile from '@assets/images/tabs/profile.png';

// The emoji keep their own colors
const getNativeIcon = (source: ImageSourcePropType) => () => ({
  type: 'image' as const,
  source,
  tinted: false
});

const getJsIcon = (source: ImageSourcePropType) => (): JSX.Element =>
  <Image source={source} style={styles.icon} />;

const NativeTab = createNativeBottomTabNavigator<ParamListBase>();
const Tab = createBottomTabNavigator<ParamListBase>();

// The native iOS tab bar, Liquid Glass on iOS 26. The screens handle the
// bar's space themselves, see useTabBarSpace
const NativeTabNavigator = (): JSX.Element => {
  const { colors } = useTheme().theme;

  return (
    <NativeTab.Navigator
      id="mainTabs"
      initialRouteName={AccountStackNavigatorEnum.HomeScreen}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        overrideScrollViewContentInsetAdjustmentBehavior: false
      }}
    >
      <NativeTab.Screen
        name={AccountStackNavigatorEnum.HomeScreen}
        component={HomeScreen}
        options={{
          tabBarLabel: 'Chats',
          tabBarIcon: getNativeIcon(Chats)
        }}
      />
      <NativeTab.Screen
        name={AccountStackNavigatorEnum.AnalyticsScreen}
        component={AnalyticsScreen}
        options={{
          tabBarLabel: 'Analytics',
          tabBarIcon: getNativeIcon(Mood)
        }}
      />
      <NativeTab.Screen
        name={AccountStackNavigatorEnum.ProfileScreen}
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: getNativeIcon(Profile)
        }}
      />
    </NativeTab.Navigator>
  );
};

// Android keeps the JS tab bar, its native one has no glass
const JsTabNavigator = (): JSX.Element => {
  const { colors } = useTheme().theme;

  return (
    <Tab.Navigator
      id="mainTabs"
      initialRouteName={AccountStackNavigatorEnum.HomeScreen}
      screenOptions={{
        headerShown: false,
        // Android would push it up above the keyboard while searching
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth
        },
        tabBarLabelStyle: styles.label
      }}
    >
      <Tab.Screen
        name={AccountStackNavigatorEnum.HomeScreen}
        component={HomeScreen}
        options={{ tabBarLabel: 'Chats', tabBarIcon: getJsIcon(Chats) }}
      />
      <Tab.Screen
        name={AccountStackNavigatorEnum.AnalyticsScreen}
        component={AnalyticsScreen}
        options={{ tabBarLabel: 'Analytics', tabBarIcon: getJsIcon(Mood) }}
      />
      <Tab.Screen
        name={AccountStackNavigatorEnum.ProfileScreen}
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: getJsIcon(Profile)
        }}
      />
    </Tab.Navigator>
  );
};

export const MainTabNavigator =
  Platform.OS === 'ios' ? NativeTabNavigator : JsTabNavigator;

const styles = StyleSheet.create({
  label: {
    fontSize: 11,
    fontWeight: '600'
  },
  icon: {
    width: 26,
    height: 26
  }
});
