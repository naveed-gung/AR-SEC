import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
  FadeIn,
  interpolate,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
} from '../../src/constants/theme';
import { useAppDispatch } from '../../src/store/hooks';
import { startSession, stopSession } from '../../src/store/slices/arSlice';
import { Badge, GlowText } from '../../src/components/ui';
import { Close, Signal, Wifi } from '../../src/assets/svg/icons';
import ARWatermark from '../../src/components/ar/ARWatermark';

const { width, height } = Dimensions.get('window');

interface HeatPoint {
  x: number;
  y: number;
  intensity: number; // 0-1
}

export default function ARSignalMapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const [heatPoints, setHeatPoints] = useState<HeatPoint[]>([]);

  const hudOpacity = useSharedValue(0);
  const scanSweep = useSharedValue(0);

  useEffect(() => {
    dispatch(startSession('signal-map'));
    hudOpacity.value = withTiming(1, { duration: 600 });

    scanSweep.value = withRepeat(
      withTiming(1, { duration: 4000, easing: Easing.linear }),
      -1,
      false
    );

    // Simulate heatmap data points appearing
    const points: HeatPoint[] = [];
    for (let i = 0; i < 25; i++) {
      const timer = setTimeout(() => {
        const point: HeatPoint = {
          x: 0.1 + Math.random() * 0.8,
          y: 0.15 + Math.random() * 0.6,
          intensity: 0.2 + Math.random() * 0.8,
        };
        setHeatPoints((prev) => [...prev, point]);
      }, 500 + i * 300);
      points.push({ x: 0, y: 0, intensity: 0 }); // placeholder
    }

    return () => {
      dispatch(stopSession());
    };
  }, []);

  const hudStyle = useAnimatedStyle(() => ({
    opacity: hudOpacity.value,
  }));

  const sweepStyle = useAnimatedStyle(() => ({
    top: interpolate(scanSweep.value, [0, 1], [0, height]),
  }));

  const intensityToColor = (intensity: number) => {
    if (intensity > 0.8) return Colors.success;
    if (intensity > 0.6) return Colors.accent;
    if (intensity > 0.4) return Colors.warning;
    return Colors.danger;
  };

  const avgIntensity =
    heatPoints.length > 0
      ? heatPoints.reduce((sum, p) => sum + p.intensity, 0) / heatPoints.length
      : 0;

  return (
    <View style={styles.container}>
      <ARWatermark />
      <View style={styles.arBackground}>
        <View style={styles.arGradient} />
      </View>

      <Animated.View style={[styles.hudOverlay, hudStyle]}>
        {/* Top bar */}
        <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <Close size={22} color={Colors.text} />
          </Pressable>
          <View style={styles.topCenter}>
            <GlowText
              text="SIGNAL MAPPER"
              style={styles.modeLabel}
              glowColor={Colors.primary}
            />
            <Badge label="MAPPING" riskLevel="info" />
          </View>
          <View style={{ width: 40 }} />
        </View>

        {/* Scan sweep line */}
        <Animated.View style={[styles.scanSweepLine, sweepStyle]} />

        {/* Heatmap points */}
        {heatPoints.map((point, i) => (
          <Animated.View
            key={i}
            entering={FadeIn.duration(300)}
            style={[
              styles.heatPoint,
              {
                left: point.x * width - 20,
                top: point.y * height - 20,
              },
            ]}
          >
            <View
              style={[
                styles.heatOuter,
                {
                  backgroundColor: intensityToColor(point.intensity) + '20',
                  borderColor: intensityToColor(point.intensity) + '40',
                },
              ]}
            />
            <View
              style={[
                styles.heatInner,
                {
                  backgroundColor: intensityToColor(point.intensity) + '60',
                  width: 12 + point.intensity * 16,
                  height: 12 + point.intensity * 16,
                  borderRadius: 6 + point.intensity * 8,
                },
              ]}
            />
            <View
              style={[
                styles.heatCore,
                { backgroundColor: intensityToColor(point.intensity) },
              ]}
            />
          </Animated.View>
        ))}

        {/* Signal strength legend */}
        <View style={[styles.legendBar, { top: insets.top + 70 }]}>
          <View style={styles.legendRow}>
            <Animated.Text style={styles.legendLabel}>WEAK</Animated.Text>
            <View style={styles.legendGradient}>
              <View style={[styles.legendBlock, { backgroundColor: Colors.danger }]} />
              <View style={[styles.legendBlock, { backgroundColor: Colors.warning }]} />
              <View style={[styles.legendBlock, { backgroundColor: Colors.accent }]} />
              <View style={[styles.legendBlock, { backgroundColor: Colors.success }]} />
            </View>
            <Animated.Text style={styles.legendLabel}>STRONG</Animated.Text>
          </View>
        </View>

        {/* Bottom stats */}
        <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.bottomRow}>
            <View style={styles.bottomStat}>
              <Animated.Text style={styles.bottomStatValue}>
                {heatPoints.length}
              </Animated.Text>
              <Animated.Text style={styles.bottomStatLabel}>
                SAMPLES
              </Animated.Text>
            </View>
            <View style={styles.bottomStat}>
              <Animated.Text
                style={[
                  styles.bottomStatValue,
                  { color: intensityToColor(avgIntensity) },
                ]}
              >
                {Math.round(avgIntensity * 100)}%
              </Animated.Text>
              <Animated.Text style={styles.bottomStatLabel}>
                AVG SIGNAL
              </Animated.Text>
            </View>
            <View style={styles.bottomStat}>
              <Signal size={20} color={Colors.primary} />
              <Animated.Text style={styles.bottomStatLabel}>
                WiFi + BLE
              </Animated.Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  arBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#060d06',
  },
  arGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background,
    opacity: 0.9,
  },
  hudOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background + 'CC',
    zIndex: 10,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topCenter: {
    alignItems: 'center',
    gap: 4,
  },
  modeLabel: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    letterSpacing: 3,
  },
  // Scan sweep
  scanSweepLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.primary + '30',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    zIndex: 2,
  },
  // Heat points
  heatPoint: {
    position: 'absolute',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  heatOuter: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
  },
  heatInner: {
    position: 'absolute',
  },
  heatCore: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  // Legend
  legendBar: {
    position: 'absolute',
    right: Spacing.md,
    backgroundColor: Colors.background + 'CC',
    padding: Spacing.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    zIndex: 10,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendGradient: {
    flexDirection: 'row',
    gap: 2,
  },
  legendBlock: {
    width: 16,
    height: 8,
  },
  legendLabel: {
    fontSize: 7,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  // Bottom
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    backgroundColor: Colors.background + 'CC',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  bottomStat: {
    alignItems: 'center',
  },
  bottomStatValue: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  bottomStatLabel: {
    fontSize: 8,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
    marginTop: 2,
  },
});
