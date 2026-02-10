import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import { IconProps, DEFAULT_ICON_SIZE, DEFAULT_ICON_COLOR } from './types';

export const DashboardIcon: React.FC<IconProps> = ({
  size = DEFAULT_ICON_SIZE,
  color = DEFAULT_ICON_COLOR,
  style,
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <Rect x="3" y="3" width="7" height="7" rx="1" stroke={color} strokeWidth={strokeWidth} />
    <Rect x="14" y="3" width="7" height="4" rx="1" stroke={color} strokeWidth={strokeWidth} />
    <Rect x="14" y="10" width="7" height="11" rx="1" stroke={color} strokeWidth={strokeWidth} />
    <Rect x="3" y="13" width="7" height="8" rx="1" stroke={color} strokeWidth={strokeWidth} />
  </Svg>
);
