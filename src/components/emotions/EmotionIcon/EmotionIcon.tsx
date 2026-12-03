import React from 'react';
import Svg, { Path } from 'react-native-svg';
import COLORS from '@constants/COLORS';

interface EmotionIconProps {
  size?: number;
}

// A happy lavender buddy with a sparkle, the same colors in both themes
export const EmotionIcon = ({
  size = 30
}: EmotionIconProps): React.JSX.Element => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M11.5 3.5c4.8 0 8.6 3.4 8.6 8.6 0 5.5-3.6 9.4-8.6 9.4S2.9 17.6 2.9 12.1c0-5.2 3.8-8.6 8.6-8.6Z"
      fill={COLORS.PASTEL_PURPLE}
    />
    {/* Happy closed eyes and a smile */}
    <Path
      d="M7.4 11.4q1.4-1.8 2.8 0M12.8 11.4q1.4-1.8 2.8 0"
      stroke={COLORS.BLACK}
      strokeWidth={1.4}
      strokeLinecap="round"
    />
    <Path
      d="M9.6 14.6q1.9 2 3.8 0"
      stroke={COLORS.BLACK}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path
      d="M20 1.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"
      fill={COLORS.PASTEL_YELLOW}
    />
  </Svg>
);
