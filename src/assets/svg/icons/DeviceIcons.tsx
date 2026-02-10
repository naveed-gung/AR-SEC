import React from 'react';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';
import { IconProps, DEFAULT_ICON_SIZE, DEFAULT_ICON_COLOR } from './types';

export const WifiIcon: React.FC<IconProps> = ({
  size = DEFAULT_ICON_SIZE,
  color = DEFAULT_ICON_COLOR,
  style,
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <Path d="M5 12.55a11 11 0 0114.08 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M1.42 9a16 16 0 0121.16 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M8.53 16.11a6 6 0 016.95 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="12" cy="20" r="1" fill={color} />
  </Svg>
);

export const WifiOffIcon: React.FC<IconProps> = ({
  size = DEFAULT_ICON_SIZE,
  color = DEFAULT_ICON_COLOR,
  style,
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <Path d="M1 1l22 22" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <Path d="M16.72 11.06A10.94 10.94 0 0119 12.55" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M5 12.55a10.94 10.94 0 015.17-2.39" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M10.71 5.05A16 16 0 0122.56 9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M1.42 9a15.91 15.91 0 014.7-2.88" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M8.53 16.11a6 6 0 016.95 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="12" cy="20" r="1" fill={color} />
  </Svg>
);

export const BluetoothIcon: React.FC<IconProps> = ({
  size = DEFAULT_ICON_SIZE,
  color = DEFAULT_ICON_COLOR,
  style,
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <Path
      d="M6.5 6.5l11 11L12 23V1l5.5 5.5-11 11"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const RouterIcon: React.FC<IconProps> = ({
  size = DEFAULT_ICON_SIZE,
  color = DEFAULT_ICON_COLOR,
  style,
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <Rect x="2" y="14" width="20" height="6" rx="1" stroke={color} strokeWidth={strokeWidth} />
    <Circle cx="6" cy="17" r="1" fill={color} />
    <Circle cx="10" cy="17" r="1" fill={color} />
    <Line x1="12" y1="6" x2="12" y2="14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <Path d="M8 10l4-4 4 4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ServerIcon: React.FC<IconProps> = ({
  size = DEFAULT_ICON_SIZE,
  color = DEFAULT_ICON_COLOR,
  style,
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <Rect x="2" y="2" width="20" height="8" rx="2" stroke={color} strokeWidth={strokeWidth} />
    <Rect x="2" y="14" width="20" height="8" rx="2" stroke={color} strokeWidth={strokeWidth} />
    <Circle cx="6" cy="6" r="1" fill={color} />
    <Circle cx="6" cy="18" r="1" fill={color} />
  </Svg>
);

export const IoTIcon: React.FC<IconProps> = ({
  size = DEFAULT_ICON_SIZE,
  color = DEFAULT_ICON_COLOR,
  style,
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <Rect x="5" y="5" width="14" height="14" rx="2" stroke={color} strokeWidth={strokeWidth} />
    <Circle cx="12" cy="12" r="2" stroke={color} strokeWidth={strokeWidth} />
    <Path d="M12 3v2M12 19v2M3 12h2M19 12h2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <Path d="M5.636 5.636l1.414 1.414M16.95 16.95l1.414 1.414M5.636 18.364l1.414-1.414M16.95 7.05l1.414-1.414" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.5} />
  </Svg>
);
