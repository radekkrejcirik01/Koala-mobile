import React, { JSX } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ParamListBase } from '@react-navigation/native';
import {
  NavigatorScreenOptions,
  NoHeader
} from '@navigation/RootNavigator/RootStackNavigator.options';
import { WelcomeScreen } from '@screens/login/WelcomeScreen/WelcomeScreen';
import { LoginStackNavigatorEnum } from '@navigation/StackNavigators/login/LoginStackNavigator.enum';
import { OnboardingShareScreen } from '@screens/login/OnboardingShareScreen/OnboardingShareScreen';
import { OnboardingSupportScreen } from '@screens/login/OnboardingSupportScreen/OnboardingSupportScreen';
import { SignUpNameScreen } from '@screens/login/SignUpNameScreen/SignUpNameScreen';
import { SignUpUsernameScreen } from '@screens/login/SignUpUsernameScreen/SignUpUsernameScreen';
import { SignUpPasswordScreen } from '@screens/login/SignUpPasswordScreen/SignUpPasswordScreen';
import { PrivacyPolicyScreen } from '@screens/login/PrivacyPolicyScreen/PrivacyPolicyScreen';
import { LoginScreen } from '@screens/login/LoginScreen/LoginScreen';
import { ForgotPasswordScreen } from '@screens/login/ForgotPasswordScreen/ForgotPasswordScreen';
import { ResetPasswordScreen } from '@screens/login/ResetPasswordScreen/ResetPasswordScreen';

const Login = createNativeStackNavigator<ParamListBase>();

export const LoginStackNavigator = (): JSX.Element => (
  <Login.Navigator id="loginStack" screenOptions={NavigatorScreenOptions}>
    <Login.Screen
      name={LoginStackNavigatorEnum.WelcomeScreen}
      component={WelcomeScreen}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.OnboardingShareScreen}
      component={OnboardingShareScreen}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.OnboardingSupportScreen}
      component={OnboardingSupportScreen}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.SignUpNameScreen}
      component={SignUpNameScreen}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.SignUpUsernameScreen}
      component={SignUpUsernameScreen}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.SignUpPasswordScreen}
      component={SignUpPasswordScreen}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.LoginScreen}
      component={LoginScreen}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.PrivacyPolicyScreen}
      component={PrivacyPolicyScreen}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.ForgotPasswordScreen}
      component={ForgotPasswordScreen as unknown as React.ComponentType}
      options={NoHeader}
    />
    <Login.Screen
      name={LoginStackNavigatorEnum.ResetPasswordScreen}
      component={ResetPasswordScreen as unknown as React.ComponentType}
      options={NoHeader}
    />
  </Login.Navigator>
);
