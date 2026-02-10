import React from 'react';
import { ViewStyle } from 'react-native';

export interface IconProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
  strokeWidth?: number;
}

export const DEFAULT_ICON_SIZE = 24;
export const DEFAULT_ICON_COLOR = '#e0e8d0';
