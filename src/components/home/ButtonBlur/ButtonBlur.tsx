import React, { JSX } from 'react';
import { View } from 'react-native';
import { ProgressiveBlurView } from '@sbaiahmed1/react-native-blur';
import { useTheme } from '@hooks/useTheme';
import { ButtonBlurProps } from '@components/home/ButtonBlur/ButtonBlur.props';

// Rings of a light blur, each smaller one on top, so the blur adds up
// towards the button and fades out at the edges
const RINGS = 4;

export const ButtonBlur = ({
  size,
  radius,
  spread,
  style
}: ButtonBlurProps): JSX.Element => {
  const { theme } = useTheme();
  const outer = size + spread * 2;

  return (
    <View
      pointerEvents="none"
      style={[{ position: 'absolute', width: outer, height: outer }, style]}
    >
      {Array.from({ length: RINGS }, (_, index) => {
        const ring = spread * (1 - index / RINGS);
        const inset = spread - ring;

        return (
          <ProgressiveBlurView
            key={index}
            blurAmount={0.5}
            startOffset={1}
            reducedTransparencyFallbackColor={theme.colors.background}
            style={{
              position: 'absolute',
              top: inset,
              left: inset,
              width: size + ring * 2,
              height: size + ring * 2,
              borderRadius: radius + ring,
              overflow: 'hidden'
            }}
          />
        );
      })}
    </View>
  );
};
