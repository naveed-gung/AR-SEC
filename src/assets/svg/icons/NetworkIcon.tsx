import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';
import { IconProps, DEFAULT_ICON_SIZE, DEFAULT_ICON_COLOR } from './types';

export const NetworkIcon: React.FC<IconProps> = ({
  size = DEFAULT_ICON_SIZE,
  color = DEFAULT_ICON_COLOR,
  style,
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <Circle cx="12" cy="5" r="2" stroke={color} strokeWidth={strokeWidth} />
    <Circle cx="5" cy="19" r="2" stroke={color} strokeWidth={strokeWidth} />
    <Circle cx="19" cy="19" r="2" stroke={color} strokeWidth={strokeWidth} />
    <Path
      d="M12 7v4M12 11l-5.5 6.5M12 11l5.5 6.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
