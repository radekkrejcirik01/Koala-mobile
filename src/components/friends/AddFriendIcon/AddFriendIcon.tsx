import React from 'react';
import Svg, { Path } from 'react-native-svg';
import COLORS from '@constants/COLORS';

interface AddFriendIconProps {
  size?: number;
}

// The share buddy (EmotionIcon) with a yellow plus in place of its sparkle
export const AddFriendIcon = ({
  size = 30
}: AddFriendIconProps): React.JSX.Element => (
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
      d="M20.2 1.4v4.6M17.9 3.7h4.6"
      stroke={COLORS.PASTEL_YELLOW}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Svg>
);
