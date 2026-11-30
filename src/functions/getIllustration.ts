import { ImageSourcePropType } from 'react-native';

// The room, cut out on dark so it sits on the dark background. The light
// one has its background color baked in
export function getIllustration(isDark: boolean): ImageSourcePropType {
  return isDark
    ? require('@assets/illustrations/room-dark.png')
    : require('@assets/illustrations/room.jpg');
}
