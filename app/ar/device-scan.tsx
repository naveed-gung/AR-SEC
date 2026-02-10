import React, { useEffect, useState, useCallback } from 'react';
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
  FadeInDown,
  interpolate,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
} from '../../src/constants/theme';
import { DeviceType } from '../../src/constants/security';
import { useAppDispatch, useAppSelector } from '../../src/store/hooks';
import {
  startSession,
  stopSession,
  addDetectedDevice,
} from '../../src/store/slices/arSlice';
import {
  Button,
  Badge,
  GlowText,
} from '../../src/components/ui';
import {
  Camera,
  Close,
  Scan as ScanIcon,
  Warning,
  ShieldCheck,
  ShieldAlert,
  Radar,
  Target,
} from '../../src/assets/svg/icons';
import ARWatermark from '../../src/components/ar/ARWatermark';

const { width, height } = Dimensions.get('window');

/**
 * AR Device Scan Screen
 *
 * This is the ViroReact AR scene for scanning and detecting devices.
 * In production, ViroARSceneNavigator would render the actual AR camera feed
 * with 3D overlays. For now, we provide the full HUD UI that overlays on top
 * of the AR view, along with a simulated camera background.
 *
 * The actual ViroReact integration would replace the "simulated" view below
 * with: <ViroARSceneNavigator initialScene={{ scene: ARDeviceScanScene }} />
 */
export default function ARDeviceScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const arState = useAppSelector((s) => s.ar);

  const [mockDevices, setMockDevices] = useState<
    Array<{ id: string; name: string; risk: string; x: number; y: number }>
  >([]);

  const scanPulse = useSharedValue(0);
  const crosshairRotation = useSharedValue(0);
  const hudOpacity = useSharedValue(0);

  useEffect(() => {
    dispatch(startSession('device-scan'));
    hudOpacity.value = withTiming(1, { duration: 600 });

    scanPulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1500, easing: Easing.out(Easing.cubic) }),
        withTiming(0, { duration: 1500, easing: Easing.in(Easing.cubic) })
      ),
      -1,
      true
    );

    crosshairRotation.value = withRepeat(
      withTiming(360, { duration: 8000, easing: Easing.linear }),
      -1,
      false
    );

    // Simulate device detection
    const timers = [
      setTimeout(() => addMockDevice('IoT Sensor', 'high', 0.3, 0.25), 2000),
      setTimeout(() => addMockDevice('Smart Camera', 'critical', 0.7, 0.4), 4000),
      setTimeout(() => addMockDevice('Router', 'low', 0.5, 0.65), 6000),
      setTimeout(() => addMockDevice('NAS Server', 'medium', 0.2, 0.55), 8000),
    ];

    return () => {
      timers.forEach(clearTimeout);
      dispatch(stopSession());
    };
  }, []);

  const addMockDevice = (name: string, risk: string, xPct: number, yPct: number) => {
    const id = `dev-${Date.now()}`;
    setMockDevices((prev) => [
      ...prev,
      { id, name, risk, x: xPct * width, y: yPct * height },
    ]);
    dispatch(
      addDetectedDevice({
        id,
        name,
        type: DeviceType.UNKNOWN,
        manufacturer: 'Unknown',
        riskScore: 0,
        riskLevel: risk as any,
        openPorts: [],
        services: [],
        cveIds: [],
        confidence: 0.5,
        position: { x: xPct, y: yPct, z: 0 },
        lastSeen: Date.now(),
      })
    );
  };

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scanPulse.value, [0, 1], [0.3, 0.8]),
    transform: [
      { scale: interpolate(scanPulse.value, [0, 1], [0.95, 1.05]) },
    ],
  }));

  const crosshairStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${crosshairRotation.value}deg` }],
  }));

  const hudStyle = useAnimatedStyle(() => ({
    opacity: hudOpacity.value,
  }));

  const riskColors: Record<string, string> = {
    low: Colors.success,
    medium: Colors.warning,
    high: Colors.accent,
    critical: Colors.danger,
  };

  return (
    <View style={styles.container}>
      {/* SRS 6.1 — Visible watermark on all AR sessions */}
      <ARWatermark />
      {/* Simulated AR camera background (would be ViroARSceneNavigator) */}
      <View style={styles.arBackground}>
        {/* Dark gradient simulating camera feed */}
        <View style={styles.arGradient} />
        {/* Grid overlay to simulate AR plane detection */}
        {Array.from({ length: 10 }).map((_, i) => (
          <View
            key={`gh-${i}`}
            style={[
              styles.arGridLine,
              styles.arGridH,
              { top: (height / 10) * i },
            ]}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <View
            key={`gv-${i}`}
            style={[
              styles.arGridLine,
              styles.arGridV,
              { left: (width / 6) * i },
            ]}
          />
        ))}
      </View>

      {/* HUD Overlay */}
      <Animated.View style={[styles.hudOverlay, hudStyle]}>
        {/* Top bar */}
        <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <Close size={22} color={Colors.text} />
          </Pressable>
          <View style={styles.topCenter}>
            <GlowText
              text="AR DEVICE SCAN"
              style={styles.modeLabel}
              glowColor={Colors.primary}
            />
            <Badge label="ACTIVE" riskLevel="info" />
          </View>
          <View style={styles.topRight}>
            <Animated.Text style={styles.fpsText}>
              {arState.frameCount || 60} FPS
            </Animated.Text>
          </View>
        </View>

        {/* Center crosshair */}
        <Animated.View style={[styles.crosshairContainer, crosshairStyle]}>
          <View style={styles.crosshair}>
            <View style={[styles.crosshairArm, styles.crosshairTop]} />
            <View style={[styles.crosshairArm, styles.crosshairBottom]} />
            <View style={[styles.crosshairArm, styles.crosshairLeft]} />
            <View style={[styles.crosshairArm, styles.crosshairRight]} />
          </View>
        </Animated.View>

        {/* Scan pulse ring */}
        <Animated.View style={[styles.scanRing, pulseStyle]} />

        {/* Detected device markers */}
        {mockDevices.map((device) => (
          <Animated.View
            key={device.id}
            entering={FadeIn.duration(400)}
            style={[
              styles.deviceMarker,
              {
                left: device.x - 40,
                top: device.y - 30,
                borderColor: riskColors[device.risk],
              },
            ]}
          >
            <View
              style={[
                styles.markerDot,
                { backgroundColor: riskColors[device.risk] },
              ]}
            />
            <Animated.Text style={styles.markerName}>
              {device.name}
            </Animated.Text>
            <Animated.Text
              style={[styles.markerRisk, { color: riskColors[device.risk] }]}
            >
              {device.risk.toUpperCase()}
            </Animated.Text>
          </Animated.View>
        ))}

        {/* Bottom controls */}
        <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.bottomStats}>
            <View style={styles.bottomStat}>
              <Animated.Text style={styles.bottomStatValue}>
                {mockDevices.length}
              </Animated.Text>
              <Animated.Text style={styles.bottomStatLabel}>
                DETECTED
              </Animated.Text>
            </View>
            <View style={styles.bottomStat}>
              <Animated.Text
                style={[styles.bottomStatValue, { color: Colors.danger }]}
              >
                {mockDevices.filter((d) => d.risk === 'critical' || d.risk === 'high').length}
              </Animated.Text>
              <Animated.Text style={styles.bottomStatLabel}>
                THREATS
              </Animated.Text>
            </View>
          </View>

          <Pressable style={styles.captureButton}>
            <View style={styles.captureInner}>
              <Radar size={28} color={Colors.primary} />
            </View>
          </Pressable>

          <View style={styles.bottomStats}>
            <View style={styles.bottomStat}>
              <Animated.Text style={styles.bottomStatValue}>
                AR
              </Animated.Text>
              <Animated.Text style={styles.bottomStatLabel}>
                MODE
              </Animated.Text>
            </View>
          </View>
        </View>

        {/* Corner brackets */}
        <View style={[styles.cornerBracket, styles.cornerTL]} />
        <View style={[styles.cornerBracket, styles.cornerTR]} />
        <View style={[styles.cornerBracket, styles.cornerBL]} />
        <View style={[styles.cornerBracket, styles.cornerBR]} />
      </Animated.View>
    </View>
  );
}

const BRACKET_SIZE = 30;
const BRACKET_WIDTH = 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  // AR background simulation
  arBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0a1a0a',
  },
  arGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background,
    opacity: 0.85,
  },
  arGridLine: {
    position: 'absolute',
    backgroundColor: Colors.primary + '08',
  },
  arGridH: {
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
  },
  arGridV: {
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
  },
  // HUD
  hudOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  // Top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background + 'CC',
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
  topRight: {
    width: 40,
    alignItems: 'flex-end',
  },
  fpsText: {
    fontSize: 9,
    fontFamily: Fonts.mono,
    color: Colors.success,
  },
  // Crosshair
  crosshairContainer: {
    position: 'absolute',
    top: height / 2 - 30,
    left: width / 2 - 30,
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crosshair: {
    width: 60,
    height: 60,
    position: 'relative',
  },
  crosshairArm: {
    position: 'absolute',
    backgroundColor: Colors.primary,
  },
  crosshairTop: {
    top: 0,
    left: 29,
    width: 2,
    height: 15,
  },
  crosshairBottom: {
    bottom: 0,
    left: 29,
    width: 2,
    height: 15,
  },
  crosshairLeft: {
    top: 29,
    left: 0,
    width: 15,
    height: 2,
  },
  crosshairRight: {
    top: 29,
    right: 0,
    width: 15,
    height: 2,
  },
  // Scan ring
  scanRing: {
    position: 'absolute',
    top: height / 2 - 80,
    left: width / 2 - 80,
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: Colors.primary + '40',
  },
  // Device markers
  deviceMarker: {
    position: 'absolute',
    backgroundColor: Colors.background + 'E0',
    borderWidth: 1,
    padding: 6,
    minWidth: 80,
    alignItems: 'center',
  },
  markerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: 4,
  },
  markerName: {
    fontSize: 9,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  markerRisk: {
    fontSize: 8,
    fontFamily: Fonts.mono,
    letterSpacing: 1,
    marginTop: 2,
  },
  // Bottom bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    backgroundColor: Colors.background + 'CC',
  },
  bottomStats: {
    alignItems: 'center',
    minWidth: 60,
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
  captureButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '10',
  },
  captureInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: Colors.primary + '40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Corner brackets
  cornerBracket: {
    position: 'absolute',
    width: BRACKET_SIZE,
    height: BRACKET_SIZE,
    borderColor: Colors.primary + '60',
  },
  cornerTL: {
    top: 80,
    left: 16,
    borderTopWidth: BRACKET_WIDTH,
    borderLeftWidth: BRACKET_WIDTH,
  },
  cornerTR: {
    top: 80,
    right: 16,
    borderTopWidth: BRACKET_WIDTH,
    borderRightWidth: BRACKET_WIDTH,
  },
  cornerBL: {
    bottom: 120,
    left: 16,
    borderBottomWidth: BRACKET_WIDTH,
    borderLeftWidth: BRACKET_WIDTH,
  },
  cornerBR: {
    bottom: 120,
    right: 16,
    borderBottomWidth: BRACKET_WIDTH,
    borderRightWidth: BRACKET_WIDTH,
  },
});
