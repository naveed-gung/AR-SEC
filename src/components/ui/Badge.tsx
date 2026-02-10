import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Fonts, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { RiskLevel, RiskColors } from '../../constants/security';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'risk';
  riskLevel?: RiskLevel | string;
  color?: string;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'default',
  riskLevel,
  color,
  size = 'sm',
  style,
}) => {
  const badgeColor = variant === 'risk' && riskLevel
    ? RiskColors[riskLevel as RiskLevel] || Colors.primary
    : color || Colors.primary;

  return (
    <View
      style={[
        styles.container,
        size === 'md' && styles.containerMd,
        { borderColor: badgeColor, backgroundColor: `${badgeColor}20` },
        style,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: badgeColor }]} />
      <Text
        style={[
          styles.label,
          size === 'md' && styles.labelMd,
          { color: badgeColor },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  containerMd: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: Spacing.xs,
  },
  label: {
    fontFamily: Fonts.mono,
    fontSize: FontSizes.xs,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  labelMd: {
    fontSize: FontSizes.sm,
  },
});
