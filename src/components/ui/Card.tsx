import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Line, Rect } from 'react-native-svg';
import { Colors, Spacing, BorderRadius } from '../../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'danger' | 'success' | 'warning';
  noPadding?: boolean;
  brackets?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = 'default',
  noPadding = false,
  brackets = true,
}) => {
  const borderColor = getBorderColor(variant);

  return (
    <View style={[styles.container, { borderColor }, !noPadding && styles.padding, style]}>
      {brackets && <CornerBrackets color={borderColor} />}
      {children}
    </View>
  );
};

const CornerBrackets: React.FC<{ color: string }> = ({ color }) => {
  const bracketSize = 12;
  const strokeWidth = 1.5;
  const offset = -1;

  return (
    <>
      {/* Top-left */}
      <View style={[styles.bracket, styles.topLeft]}>
        <Svg width={bracketSize} height={bracketSize} viewBox={`0 0 ${bracketSize} ${bracketSize}`}>
          <Line x1={0} y1={0} x2={bracketSize} y2={0} stroke={color} strokeWidth={strokeWidth} />
          <Line x1={0} y1={0} x2={0} y2={bracketSize} stroke={color} strokeWidth={strokeWidth} />
        </Svg>
      </View>
      {/* Top-right */}
      <View style={[styles.bracket, styles.topRight]}>
        <Svg width={bracketSize} height={bracketSize} viewBox={`0 0 ${bracketSize} ${bracketSize}`}>
          <Line x1={0} y1={0} x2={bracketSize} y2={0} stroke={color} strokeWidth={strokeWidth} />
          <Line x1={bracketSize} y1={0} x2={bracketSize} y2={bracketSize} stroke={color} strokeWidth={strokeWidth} />
        </Svg>
      </View>
      {/* Bottom-left */}
      <View style={[styles.bracket, styles.bottomLeft]}>
        <Svg width={bracketSize} height={bracketSize} viewBox={`0 0 ${bracketSize} ${bracketSize}`}>
          <Line x1={0} y1={bracketSize} x2={bracketSize} y2={bracketSize} stroke={color} strokeWidth={strokeWidth} />
          <Line x1={0} y1={0} x2={0} y2={bracketSize} stroke={color} strokeWidth={strokeWidth} />
        </Svg>
      </View>
      {/* Bottom-right */}
      <View style={[styles.bracket, styles.bottomRight]}>
        <Svg width={bracketSize} height={bracketSize} viewBox={`0 0 ${bracketSize} ${bracketSize}`}>
          <Line x1={0} y1={bracketSize} x2={bracketSize} y2={bracketSize} stroke={color} strokeWidth={strokeWidth} />
          <Line x1={bracketSize} y1={0} x2={bracketSize} y2={bracketSize} stroke={color} strokeWidth={strokeWidth} />
        </Svg>
      </View>
    </>
  );
};

function getBorderColor(variant: CardProps['variant']): string {
  switch (variant) {
    case 'danger': return Colors.danger;
    case 'success': return Colors.success;
    case 'warning': return Colors.warning;
    case 'elevated': return Colors.primary;
    default: return Colors.border;
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  padding: {
    padding: Spacing.lg,
  },
  bracket: {
    position: 'absolute',
    zIndex: 1,
  },
  topLeft: {
    top: -1,
    left: -1,
  },
  topRight: {
    top: -1,
    right: -1,
  },
  bottomLeft: {
    bottom: -1,
    left: -1,
  },
  bottomRight: {
    bottom: -1,
    right: -1,
  },
});
