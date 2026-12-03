import React, { JSX, useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HapticFeedbackTypes, trigger } from 'react-native-haptic-feedback';
import { useNavigation } from '@hooks/useNavigation';
import { RootStackNavigatorEnum } from '@navigation/RootNavigator/RootStackNavigator.enum';
import { LoginStackNavigatorEnum } from '@navigation/StackNavigators/login/LoginStackNavigator.enum';
import { setUsernameAction } from '@store/NewAccountReducer';
import { ReducerProps } from '@store/index/index.props';
import { SignUpUsernameScreenStyle } from '@screens/login/SignUpUsernameScreen/SignUpUsernameScreen.style';
import { Button } from '@components/general/Button/Button';
import { AuthLayout } from '@components/login/AuthLayout/AuthLayout';
import { AuthInput } from '@components/login/AuthInput/AuthInput';
import { postRequest } from '@utils/Axios/Axios.service';
import { ResponseInterface } from '@interfaces/response/Response.interface';
import { UsernamePostInterface } from '@interfaces/post/Post.interface';
import { removeSpaces } from '@functions/removeSpaces';

export const SignUpUsernameScreen = (): JSX.Element => {
  const dispatch = useDispatch();
  const { navigateTo } = useNavigation(RootStackNavigatorEnum.LoginStack);

  const { name } = useSelector((state: ReducerProps) => state.newAccount);

  const [username, setUsername] = useState<string>('');
  const [error, setError] = useState<string>();
  const [posting, setPosting] = useState<boolean>(false);

  const onChangeUsername = useCallback((value: string) => {
    setUsername(removeSpaces(value));
    setError(undefined);
  }, []);

  const onPressNext = useCallback(() => {
    if (posting) {
      return;
    }
    if (!username) {
      trigger(HapticFeedbackTypes.notificationError);
      setError('Choose a username');
      return;
    }

    setPosting(true);

    postRequest<ResponseInterface, UsernamePostInterface>('username', {
      username
    }).subscribe((response: ResponseInterface) => {
      setPosting(false);

      if (!response?.status) {
        setError('Something went wrong. Please try again.');
        return;
      }

      if (response?.message?.includes('taken')) {
        trigger(HapticFeedbackTypes.notificationError);
        setError('This username is already taken');
        return;
      }

      dispatch(setUsernameAction(username));
      navigateTo(LoginStackNavigatorEnum.SignUpPasswordScreen);
    });
  }, [dispatch, navigateTo, posting, username]);

  return (
    <AuthLayout
      title={name ? `Nice to meet you, ${name}` : 'Choose a username'}
      subtitle="Choose a username. Friends will use it to find and add you"
      step={2}
      totalSteps={4}
      footer={
        <Button
          title="Continue"
          posting={posting}
          onPress={onPressNext}
          style={SignUpUsernameScreenStyle.button}
        />
      }
    >
      <AuthInput
        autoFocus
        placeholder="Username"
        autoCapitalize="none"
        textContentType="username"
        autoComplete="username-new"
        returnKeyType="next"
        value={username}
        error={error}
        onChangeText={onChangeUsername}
        onSubmitEditing={onPressNext}
      />
    </AuthLayout>
  );
};
