import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors, Fonts, FontSizes } from '../../constants/theme';

/**
 * AR Watermark Overlay
 *
 * SRS Section 6.1: All AR scanning sessions must display a visible watermark
 * reading "SECURITY ASSESSMENT MODE" to distinguish from malicious activities.
 *
 * This component renders a semi-transparent pulsing overlay at the top of
 * every AR scene, ensuring participants and observers are aware the device
 * is in professional security assessment mode.
 */
export default function ARWatermark() {
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      <View style={styles.strip}>
        <Animated.Text style={[styles.text, animatedStyle]}>
          SECURITY ASSESSMENT MODE
        </Animated.Text>
        <Animated.View style={[styles.line, animatedStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    alignItems: 'center',
    paddingTop: 4,
  },
  strip: {
    backgroundColor: 'rgba(212, 164, 38, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(212, 164, 38, 0.3)',
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  text: {
    fontFamily: Fonts.mono,
    fontSize: FontSizes.xs,
    color: Colors.primary,
    letterSpacing: 3,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  line: {
    width: 120,
    height: 1,
    backgroundColor: Colors.primary,
    marginTop: 3,
  },
});
