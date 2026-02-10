import React, { useEffect } from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  FadeInDown,
  Easing,
} from 'react-native-reanimated';
import { Colors, Fonts, FontSizes, Spacing } from '../src/constants/theme';
import { ScanlineEffect, Button, GlowText } from '../src/components/ui';
import { Warning, ChevronLeft } from '../src/assets/svg/icons';

const { width } = Dimensions.get('window');

export default function NotFoundScreen() {
  const router = useRouter();
  const glitch = useSharedValue(0);

  useEffect(() => {
    glitch.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 100, easing: Easing.steps(1) }),
        withTiming(0, { duration: 2000 }),
        withTiming(-1, { duration: 80, easing: Easing.steps(1) }),
        withTiming(0, { duration: 3000 }),
      ),
      -1,
    );
  }, []);

  const glitchStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: glitch.value * 4 }],
    opacity: glitch.value === 0 ? 1 : 0.8,
  }));

  return (
    <View style={styles.container}>
      <ScanlineEffect />

      {/* Grid pattern */}
      <View style={styles.gridOverlay}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View
            key={`h${i}`}
            style={[
              styles.gridLine,
              { top: (i / 20) * 600, width: '100%', height: StyleSheet.hairlineWidth },
            ]}
          />
        ))}
      </View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.content}>
        <Animated.View style={[styles.iconContainer, glitchStyle]}>
          <Warning size={64} color={Colors.danger} />
        </Animated.View>

        <Animated.View style={glitchStyle}>
          <Animated.Text style={styles.errorCode}>404</Animated.Text>
        </Animated.View>

        <GlowText
          text="SECTOR NOT FOUND"
          style={styles.title}
          glowColor={Colors.danger}
        />

        <Animated.Text style={styles.description}>
          {'// TARGET COORDINATE INVALID\n// ROUTE DOES NOT EXIST IN SYSTEM\n// REDIRECTING TO COMMAND CENTER...'}
        </Animated.Text>

        <View style={styles.divider} />

        <Button
          title="RETURN TO BASE"
          variant="primary"
          icon={<ChevronLeft size={16} color={Colors.background} />}
          onPress={() => router.replace('/(tabs)/dashboard')}
          style={styles.button}
        />

        <Animated.Text style={styles.footer}>
          AR-SEC // NAVIGATION ERROR
        </Animated.Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.05,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: Colors.primary,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderWidth: 1,
    borderColor: Colors.danger + '60',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    backgroundColor: Colors.danger + '08',
  },
  errorCode: {
    fontSize: 72,
    fontFamily: Fonts.mono,
    color: Colors.danger,
    letterSpacing: 8,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 4,
    marginBottom: Spacing.lg,
  },
  description: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  divider: {
    width: 120,
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  button: {
    width: width * 0.6,
  },
  footer: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 2,
    marginTop: Spacing.xl,
    opacity: 0.5,
  },
});
