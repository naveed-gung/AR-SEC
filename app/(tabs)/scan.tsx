import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
  FadeInDown,
  FadeInRight,
  interpolate,
  cancelAnimation,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
} from '../../src/constants/theme';
import { useAppSelector, useAppDispatch } from '../../src/store/hooks';
import {
  startScan,
  pauseScan,
  resumeScan,
  completeScan,
} from '../../src/store/slices/networkSlice';
import {
  Header,
  Card,
  Button,
  GlowText,
  Badge,
  ScanlineEffect,
} from '../../src/components/ui';
import {
  Scan as ScanIcon,
  Radar,
  Wifi,
  WifiOff,
  Bluetooth,
  Router as RouterIcon,
  Server,
  IoT,
  Warning,
  Check,
  ChevronRight,
  Camera,
  Play,
  Pause,
} from '../../src/assets/svg/icons';

const { width } = Dimensions.get('window');

type ScanMode = 'idle' | 'scanning' | 'paused' | 'complete';

export default function ScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const networkState = useAppSelector((s) => s.network);

  const [scanMode, setScanMode] = useState<ScanMode>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [scanTime, setScanTime] = useState(0);

  const radarRotation = useSharedValue(0);
  const radarPulse = useSharedValue(0);
  const scanBarY = useSharedValue(0);

  useEffect(() => {
    if (scanMode === 'scanning') {
      radarRotation.value = withRepeat(
        withTiming(360, { duration: 2000, easing: Easing.linear }),
        -1,
        false
      );
      radarPulse.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1000, easing: Easing.out(Easing.cubic) }),
          withTiming(0, { duration: 1000, easing: Easing.in(Easing.cubic) })
        ),
        -1,
        true
      );
    } else {
      cancelAnimation(radarRotation);
      cancelAnimation(radarPulse);
    }
  }, [scanMode]);

  // Mock scanning progress
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (scanMode === 'scanning') {
      interval = setInterval(() => {
        setScanProgress((p) => {
          if (p >= 100) {
            setScanMode('complete');
            dispatch(completeScan());
            return 100;
          }
          return p + 2;
        });
        setScanTime((t) => t + 1);
      }, 500);
    }
    return () => clearInterval(interval);
  }, [scanMode]);

  const handleStartScan = useCallback(() => {
    setScanMode('scanning');
    setScanProgress(0);
    setScanTime(0);
    dispatch(startScan());
  }, []);

  const handlePauseScan = useCallback(() => {
    setScanMode('paused');
    dispatch(pauseScan());
  }, []);

  const handleResumeScan = useCallback(() => {
    setScanMode('scanning');
    dispatch(resumeScan());
  }, []);

  const handleOpenAR = useCallback(() => {
    router.push('/ar/device-scan');
  }, []);

  const radarStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${radarRotation.value}deg` }],
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: interpolate(radarPulse.value, [0, 1], [0.2, 0.6]),
    transform: [{ scale: interpolate(radarPulse.value, [0, 1], [0.8, 1.2]) }],
  }));

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Mock detected devices
  const mockDevices = [
    { id: '1', name: 'Office Router', type: 'router', risk: 'low', ip: '192.168.1.1' },
    { id: '2', name: 'IoT Sensor Hub', type: 'iot', risk: 'high', ip: '192.168.1.23' },
    { id: '3', name: 'NAS Server', type: 'server', risk: 'medium', ip: '192.168.1.50' },
    { id: '4', name: 'Smart Camera', type: 'iot', risk: 'critical', ip: '192.168.1.67' },
  ];

  const deviceIcons: Record<string, React.ReactNode> = {
    router: <RouterIcon size={20} color={Colors.accent} />,
    iot: <IoT size={20} color={Colors.warning} />,
    server: <Server size={20} color={Colors.info} />,
  };

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header title="SCAN OPERATIONS" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Radar Display */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <Card style={styles.radarCard}>
            <View style={styles.radarContainer}>
              <View style={styles.radarBg}>
                {/* Concentric circles */}
                {[1, 0.75, 0.5, 0.25].map((scale, i) => (
                  <View
                    key={i}
                    style={[
                      styles.radarCircle,
                      {
                        width: 200 * scale,
                        height: 200 * scale,
                        borderRadius: 100 * scale,
                      },
                    ]}
                  />
                ))}
                {/* Crosshairs */}
                <View style={styles.crosshairH} />
                <View style={styles.crosshairV} />

                {/* Rotating sweep */}
                {scanMode === 'scanning' && (
                  <Animated.View style={[styles.radarSweep, radarStyle]}>
                    <View style={styles.sweepLine} />
                  </Animated.View>
                )}

                {/* Pulse ring */}
                {scanMode === 'scanning' && (
                  <Animated.View style={[styles.pulseRing, pulseStyle]} />
                )}

                {/* Center icon */}
                <View style={styles.radarCenter}>
                  <Radar size={32} color={Colors.primary} />
                </View>

                {/* Device dots (mock positions) */}
                {scanProgress > 20 && (
                  <Animated.View
                    entering={FadeInDown.duration(300)}
                    style={[styles.deviceDot, { top: 30, left: 70 }]}
                  />
                )}
                {scanProgress > 40 && (
                  <Animated.View
                    entering={FadeInDown.duration(300)}
                    style={[
                      styles.deviceDot,
                      styles.deviceDotDanger,
                      { top: 50, right: 40 },
                    ]}
                  />
                )}
                {scanProgress > 60 && (
                  <Animated.View
                    entering={FadeInDown.duration(300)}
                    style={[
                      styles.deviceDot,
                      styles.deviceDotWarning,
                      { bottom: 60, left: 45 },
                    ]}
                  />
                )}
                {scanProgress > 80 && (
                  <Animated.View
                    entering={FadeInDown.duration(300)}
                    style={[
                      styles.deviceDot,
                      styles.deviceDotCritical,
                      { bottom: 30, right: 60 },
                    ]}
                  />
                )}
              </View>
            </View>

            {/* Scan stats */}
            <View style={styles.scanStats}>
              <View style={styles.scanStat}>
                <Animated.Text style={styles.scanStatValue}>
                  {scanProgress}%
                </Animated.Text>
                <Animated.Text style={styles.scanStatLabel}>
                  PROGRESS
                </Animated.Text>
              </View>
              <View style={styles.scanStat}>
                <Animated.Text style={styles.scanStatValue}>
                  {formatTime(scanTime)}
                </Animated.Text>
                <Animated.Text style={styles.scanStatLabel}>
                  ELAPSED
                </Animated.Text>
              </View>
              <View style={styles.scanStat}>
                <Animated.Text style={styles.scanStatValue}>
                  {scanProgress > 80 ? 4 : scanProgress > 60 ? 3 : scanProgress > 40 ? 2 : scanProgress > 20 ? 1 : 0}
                </Animated.Text>
                <Animated.Text style={styles.scanStatLabel}>
                  DEVICES
                </Animated.Text>
              </View>
            </View>

            {/* Progress bar */}
            <View style={styles.progressBarBg}>
              <Animated.View
                style={[
                  styles.progressBarFill,
                  { width: `${scanProgress}%` as any },
                ]}
              />
            </View>
          </Card>
        </Animated.View>

        {/* Scan Controls */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(400)}
          style={styles.controlsRow}
        >
          {scanMode === 'idle' || scanMode === 'complete' ? (
            <Button
              title="START SCAN"
              variant="primary"
              icon={<ScanIcon size={18} color={Colors.background} />}
              onPress={handleStartScan}
              style={styles.controlButton}
            />
          ) : scanMode === 'scanning' ? (
            <Button
              title="PAUSE"
              variant="secondary"
              icon={<Pause size={18} color={Colors.primary} />}
              onPress={handlePauseScan}
              style={styles.controlButton}
            />
          ) : (
            <Button
              title="RESUME"
              variant="primary"
              icon={<Play size={18} color={Colors.background} />}
              onPress={handleResumeScan}
              style={styles.controlButton}
            />
          )}
          <Button
            title="AR VIEW"
            variant="outline"
            icon={<Camera size={18} color={Colors.primary} />}
            onPress={handleOpenAR}
            style={styles.controlButton}
          />
        </Animated.View>

        {/* Scan type selector */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <GlowText
            text="SCAN MODULES"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <View style={styles.modulesRow}>
            {[
              { label: 'WiFi', icon: <Wifi size={20} color={Colors.success} />, active: true },
              { label: 'BLE', icon: <Bluetooth size={20} color={Colors.accent} />, active: true },
              { label: 'Ports', icon: <Server size={20} color={Colors.info} />, active: false },
              { label: 'Vuln', icon: <Warning size={20} color={Colors.warning} />, active: false },
            ].map((mod, i) => (
              <Pressable key={mod.label} style={[styles.moduleChip, mod.active && styles.moduleChipActive]}>
                {mod.icon}
                <Animated.Text
                  style={[styles.moduleLabel, mod.active && styles.moduleLabelActive]}
                >
                  {mod.label}
                </Animated.Text>
              </Pressable>
            ))}
          </View>
        </Animated.View>

        {/* Detected Devices */}
        {scanProgress > 0 && (
          <Animated.View entering={FadeInDown.delay(400).duration(400)}>
            <GlowText
              text="DETECTED DEVICES"
              style={styles.sectionLabel}
              glowColor={Colors.primary}
            />
            {mockDevices
              .filter((_, i) => scanProgress > (i + 1) * 20)
              .map((device, i) => (
                <Animated.View
                  key={device.id}
                  entering={FadeInRight.delay(i * 100).duration(300)}
                >
                  <Pressable
                    style={styles.deviceRow}
                    onPress={() => router.push(`/device/${device.id}` as any)}
                  >
                    <View style={styles.deviceIcon}>
                      {deviceIcons[device.type] || <IoT size={20} color={Colors.textMuted} />}
                    </View>
                    <View style={styles.deviceInfo}>
                      <Animated.Text style={styles.deviceName}>
                        {device.name}
                      </Animated.Text>
                      <Animated.Text style={styles.deviceIp}>
                        {device.ip}
                      </Animated.Text>
                    </View>
                    <Badge
                      label={device.risk.toUpperCase()}
                      riskLevel={device.risk as any}
                    />
                    <ChevronRight size={14} color={Colors.textMuted} />
                  </Pressable>
                </Animated.View>
              ))}
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
  },
  sectionLabel: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 3,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  // Radar
  radarCard: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  radarContainer: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  radarBg: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  radarCircle: {
    position: 'absolute',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.primary + '30',
  },
  crosshairH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.primary + '20',
  },
  crosshairV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
    backgroundColor: Colors.primary + '20',
  },
  radarSweep: {
    position: 'absolute',
    width: 200,
    height: 200,
    alignItems: 'center',
  },
  sweepLine: {
    width: 2,
    height: 100,
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  pulseRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  radarCenter: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.primary + '40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.success,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  deviceDotDanger: {
    backgroundColor: Colors.danger,
    shadowColor: Colors.danger,
  },
  deviceDotWarning: {
    backgroundColor: Colors.warning,
    shadowColor: Colors.warning,
  },
  deviceDotCritical: {
    backgroundColor: Colors.danger,
    shadowColor: Colors.danger,
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  // Scan stats
  scanStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: Spacing.md,
  },
  scanStat: {
    alignItems: 'center',
  },
  scanStatValue: {
    fontSize: FontSizes.xl,
    fontFamily: Fonts.mono,
    color: Colors.primary,
  },
  scanStatLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
    marginTop: 2,
  },
  // Progress bar
  progressBarBg: {
    width: '100%',
    height: 4,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  // Controls
  controlsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  controlButton: {
    flex: 1,
  },
  // Modules
  modulesRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  moduleChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  moduleChipActive: {
    borderColor: Colors.primary + '60',
    backgroundColor: Colors.primary + '10',
  },
  moduleLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  moduleLabelActive: {
    color: Colors.primary,
  },
  // Device list
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.xs,
    gap: Spacing.sm,
  },
  deviceIcon: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  deviceIp: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
