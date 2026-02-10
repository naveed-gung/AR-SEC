import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors, Fonts, FontSizes, Spacing } from '../../constants/theme';

interface HeaderProps {
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  leftElement?: React.ReactNode;
  showScanline?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  rightElement,
  leftElement,
  showScanline = true,
}) => {
  const insets = useSafeAreaInsets();
  const scanlinePosition = useSharedValue(0);

  React.useEffect(() => {
    if (showScanline) {
      scanlinePosition.value = withRepeat(
        withTiming(1, { duration: 8000, easing: Easing.linear }),
        -1,
        false
      );
    }
  }, [showScanline]);

  const scanlineStyle = useAnimatedStyle(() => ({
    top: `${scanlinePosition.value * 100}%` as any,
  }));

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.sm }]}>
      <View style={styles.row}>
        {leftElement && <View style={styles.leftElement}>{leftElement}</View>}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        {rightElement && <View style={styles.rightElement}>{rightElement}</View>}
      </View>
      <View style={styles.divider} />
      {showScanline && (
        <Animated.View style={[styles.scanline, scanlineStyle]} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    position: 'relative',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontFamily: Fonts.heading,
    fontSize: FontSizes['2xl'],
    color: Colors.primary,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: Fonts.mono,
    fontSize: FontSizes.xs,
    color: Colors.textDim,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  leftElement: {
    marginRight: Spacing.md,
  },
  rightElement: {
    marginLeft: Spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.primary,
    opacity: 0.3,
    marginTop: Spacing.sm,
  },
  scanline: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.scanline,
  },
});
