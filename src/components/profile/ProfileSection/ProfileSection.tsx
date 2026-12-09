import React, { JSX } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@hooks/useTheme';
import { ProfileSectionProps } from '@components/profile/ProfileSection/ProfileSection.props';
import { useProfileSectionStyle } from '@components/profile/ProfileSection/ProfileSection.style';

export const ProfileSection = ({
  title,
  footer,
  children
}: ProfileSectionProps): JSX.Element => {
  const ProfileSectionStyle = useProfileSectionStyle();
  const theme = useTheme();
  return (
    <View style={ProfileSectionStyle.container}>
      {!!title && <Text style={ProfileSectionStyle.title}>{title}</Text>}
      <View
        style={[
          ProfileSectionStyle.card,
          // Same as the Analytics cards
          {
            backgroundColor: theme.isDark
              ? theme.theme.colors.surface
              : theme.theme.colors.surface_200
          }
        ]}
      >
        {children}
      </View>
      {!!footer && <Text style={ProfileSectionStyle.footer}>{footer}</Text>}
    </View>
  );
};
