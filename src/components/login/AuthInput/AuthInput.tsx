import React, { forwardRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useTheme } from '@hooks/useTheme';
import { AuthInputProps } from '@components/login/AuthInput/AuthInput.props';
import { useAuthInputStyle } from '@components/login/AuthInput/AuthInput.style';

export const AuthInput = forwardRef<TextInput, AuthInputProps>(
  ({ error, hint, password, ...props }, ref) => {
    const AuthInputStyle = useAuthInputStyle();
    const theme = useTheme();

    const [hidden, setHidden] = useState<boolean>(true);

    const message = error || hint;

    return (
      <View style={AuthInputStyle.container}>
        <View
          style={[
            AuthInputStyle.field,
            // Same as the Analytics cards
            {
              backgroundColor: theme.isDark
                ? theme.theme.colors.surface
                : theme.theme.colors.surface_200
            }
          ]}
        >
          <TextInput
            ref={ref}
            autoCorrect={false}
            secureTextEntry={password && hidden}
            placeholderTextColor={theme.theme.colors.placeholder}
            selectionColor={theme.theme.colors.accent}
            style={[AuthInputStyle.input, { color: theme.theme.colors.text }]}
            {...props}
          />
          {password && (
            <TouchableOpacity
              hitSlop={12}
              activeOpacity={0.7}
              onPress={() => setHidden((value) => !value)}
            >
              <Text style={AuthInputStyle.toggle}>
                {hidden ? 'Show' : 'Hide'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
        {!!message && (
          <Animated.Text
            key={message}
            entering={FadeIn.duration(200)}
            style={[
              AuthInputStyle.message,
              !!error && AuthInputStyle.errorMessage
            ]}
          >
            {message}
          </Animated.Text>
        )}
      </View>
    );
  }
);
