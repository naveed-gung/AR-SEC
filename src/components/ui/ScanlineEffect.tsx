import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors, Animation } from '../../constants/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ScanlineEffectProps {
  speed?: number;
  color?: string;
  opacity?: number;
}

export const ScanlineEffect: React.FC<ScanlineEffectProps> = ({
  speed = Animation.scanlineSpeed,
  color = Colors.primary,
  opacity = 0.04,
}) => {
  const position = useSharedValue(0);

  React.useEffect(() => {
    position.value = withRepeat(
      withTiming(1, { duration: speed, easing: Easing.linear }),
      -1,
      false
    );
  }, [speed]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: position.value * SCREEN_HEIGHT }],
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      {/* Scanline bar */}
      <Animated.View
        style={[
          styles.scanline,
          { backgroundColor: color, opacity },
          animatedStyle,
        ]}
      />
      {/* Static CRT scanlines overlay */}
      {Array.from({ length: Math.ceil(SCREEN_HEIGHT / 4) }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.crtLine,
            { top: i * 4 },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  scanline: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 80,
    top: -80,
  },
  crtLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.06)',
  },
});
