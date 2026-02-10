import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Dimensions, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withRepeat,
  Easing,
  FadeIn,
  FadeInDown,
  interpolate,
} from 'react-native-reanimated';
import { Colors, Fonts, FontSizes, Spacing, Animation } from '../src/constants/theme';
import { ArSecLogo } from '../src/assets/svg/logos/ArSecLogo';
import { AuthorButtons, GlowText, ScanlineEffect } from '../src/components/ui';
import { useAppSelector } from '../src/store/hooks';

const { width, height } = Dimensions.get('window');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function LandingScreen() {
  const router = useRouter();
  const [showContent, setShowContent] = useState(false);
  const consentAccepted = useAppSelector((s) => s.settings.consentAccepted);

  const logoScale = useSharedValue(0.3);
  const logoOpacity = useSharedValue(0);
  const lineWidth = useSharedValue(0);
  const buttonGlow = useSharedValue(0);
  const gridOpacity = useSharedValue(0);
  const hexRotation = useSharedValue(0);

  useEffect(() => {
    // Sequence: logo fades in → scales up → line expands → content appears
    logoOpacity.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) });
    logoScale.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.back(1.2)) });

    hexRotation.value = withRepeat(
      withTiming(360, { duration: 20000, easing: Easing.linear }),
      -1,
      false
    );

    setTimeout(() => {
      lineWidth.value = withTiming(width * 0.7, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      });
      gridOpacity.value = withTiming(0.06, { duration: 1200 });
    }, 800);

    setTimeout(() => {
      setShowContent(true);
      buttonGlow.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
          withTiming(0.4, { duration: 1500, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
    }, 1400);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));

  const lineAnimatedStyle = useAnimatedStyle(() => ({
    width: lineWidth.value,
    height: 2,
    backgroundColor: Colors.primary,
    alignSelf: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    borderColor: Colors.primary,
    shadowOpacity: interpolate(buttonGlow.value, [0, 1], [0.3, 0.9]),
    shadowRadius: interpolate(buttonGlow.value, [0, 1], [4, 16]),
  }));

  const gridAnimStyle = useAnimatedStyle(() => ({
    opacity: gridOpacity.value,
  }));

  const hexBgStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${hexRotation.value}deg` }],
  }));

  const handleInitialize = () => {
    if (!consentAccepted) {
      router.replace('/consent');
    } else {
      router.replace('/(tabs)/dashboard');
    }
  };

  return (
    <View style={styles.container}>
      <ScanlineEffect />

      {/* Background grid pattern */}
      <Animated.View style={[styles.gridOverlay, gridAnimStyle]}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View
            key={`h-${i}`}
            style={[
              styles.gridLine,
              styles.gridLineH,
              { top: (height / 20) * i },
            ]}
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <View
            key={`v-${i}`}
            style={[
              styles.gridLine,
              styles.gridLineV,
              { left: (width / 12) * i },
            ]}
          />
        ))}
      </Animated.View>

      {/* Logo */}
      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <Animated.View style={hexBgStyle}>
          <ArSecLogo width={140} height={140} />
        </Animated.View>
      </Animated.View>

      {/* Title with typewriter effect */}
      {showContent && (
        <Animated.View entering={FadeIn.duration(400)} style={styles.titleSection}>
          <GlowText
            text="AR-SEC"
            style={styles.title}
            glowColor={Colors.primary}
            isHeading
          />
          <GlowText
            text="AUGMENTED REALITY"
            style={styles.subtitle}
            delay={300}
          />
          <GlowText
            text="SECURITY TOOLKIT"
            style={styles.subtitle}
            delay={600}
          />
        </Animated.View>
      )}

      {/* Expanding line */}
      <Animated.View style={lineAnimatedStyle} />

      {/* Version + status */}
      {showContent && (
        <Animated.View
          entering={FadeInDown.delay(200).duration(500)}
          style={styles.statusSection}
        >
          <GlowText
            text="v1.0.0 // PHASE I-IV READY"
            style={styles.versionText}
            delay={900}
          />
          <GlowText
            text="SYSTEMS NOMINAL"
            style={styles.statusText}
            glowColor={Colors.success}
            delay={1200}
          />
        </Animated.View>
      )}

      {/* Initialize button */}
      {showContent && (
        <Animated.View entering={FadeInDown.delay(400).duration(600)}>
          <AnimatedPressable
            onPress={handleInitialize}
            style={[styles.initButton, buttonAnimatedStyle]}
          >
            <GlowText
              text="[ INITIALIZE ]"
              style={styles.initButtonText}
              glowColor={Colors.primary}
              delay={1500}
            />
          </AnimatedPressable>
        </Animated.View>
      )}

      {/* Feature tags */}
      {showContent && (
        <Animated.View
          entering={FadeInDown.delay(600).duration(500)}
          style={styles.featureTags}
        >
          {['AR SCANNING', 'NETWORK RECON', 'THREAT INTEL', 'COMPLIANCE'].map(
            (tag, i) => (
              <View key={tag} style={styles.tag}>
                <GlowText
                  text={tag}
                  style={styles.tagText}
                  delay={1800 + i * 150}
                />
              </View>
            )
          )}
        </Animated.View>
      )}

      {/* Author buttons at bottom */}
      {showContent && (
        <Animated.View
          entering={FadeInDown.delay(800).duration(500)}
          style={styles.authorSection}
        >
          <AuthorButtons />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: Colors.primary,
  },
  gridLineH: {
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
  },
  gridLineV: {
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
  },
  logoContainer: {
    marginBottom: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 42,
    fontFamily: Fonts.heading,
    color: Colors.primary,
    letterSpacing: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
    letterSpacing: 4,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  statusSection: {
    alignItems: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  versionText: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 2,
  },
  statusText: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.success,
    letterSpacing: 2,
    marginTop: Spacing.xs,
  },
  initButton: {
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xxl,
    backgroundColor: Colors.primary + '10',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
    marginBottom: Spacing.xl,
  },
  initButtonText: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    letterSpacing: 4,
    textAlign: 'center',
  },
  featureTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  tag: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    backgroundColor: Colors.surface + '40',
  },
  tagText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 2,
  },
  authorSection: {
    position: 'absolute',
    bottom: 40,
    left: Spacing.lg,
    right: Spacing.lg,
  },
});
