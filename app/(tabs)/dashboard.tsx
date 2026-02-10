import React, { useEffect } from 'react';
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
  withDelay,
  withRepeat,
  withSequence,
  Easing,
  FadeInDown,
  FadeInRight,
  interpolate,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
  BorderRadius,
} from '../../src/constants/theme';
import { useAppSelector } from '../../src/store/hooks';
import {
  Header,
  Card,
  GlowText,
  RiskGauge,
  Badge,
  ScanlineEffect,
} from '../../src/components/ui';
import {
  ShieldCheck,
  Wifi,
  Scan as ScanIcon,
  Radar,
  Target,
  Signal,
  Camera,
  Network as NetworkIcon,
  Audit,
  Play,
  ChevronRight,
  Warning,
  Check,
} from '../../src/assets/svg/icons';
import { ArSecLogo } from '../../src/assets/svg/logos/ArSecLogo';

const { width } = Dimensions.get('window');
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  route: string;
  color: string;
}

const quickActions: QuickAction[] = [
  {
    id: 'ar-scan',
    title: 'AR DEVICE SCAN',
    subtitle: 'Detect & visualize threats',
    icon: <Camera size={28} color={Colors.primary} />,
    route: '/ar/device-scan',
    color: Colors.primary,
  },
  {
    id: 'ar-network',
    title: 'NETWORK RECON',
    subtitle: 'Map network topology',
    icon: <NetworkIcon size={28} color={Colors.accent} />,
    route: '/ar/network-viz',
    color: Colors.accent,
  },
  {
    id: 'ar-signal',
    title: 'SIGNAL MAPPER',
    subtitle: 'WiFi/BLE heatmap',
    icon: <Signal size={28} color={Colors.success} />,
    route: '/ar/signal-map',
    color: Colors.success,
  },
  {
    id: 'ar-audit',
    title: 'GUIDED AUDIT',
    subtitle: 'Compliance walkthrough',
    icon: <Audit size={28} color={Colors.info} />,
    route: '/ar/guided-audit',
    color: Colors.info,
  },
];

export default function DashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const networkState = useAppSelector((s) => s.network);
  const arState = useAppSelector((s) => s.ar);

  const pulseAnim = useSharedValue(0);
  const statsAnim = useSharedValue(0);

  useEffect(() => {
    pulseAnim.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    statsAnim.value = withDelay(300, withTiming(1, { duration: 800 }));
  }, []);

  const threatLevel = 42; // Mock - would come from real analysis
  const devicesFound = networkState.bleDevices.length + networkState.wifiNetworks.length;
  const openPorts = 3; // Mock
  const criticalFindings = 1; // Mock

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header
        title="COMMAND CENTER"
        leftElement={<ArSecLogo width={28} height={28} />}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Threat Level Gauge */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Card variant="danger" style={styles.threatCard}>
            <View style={styles.threatHeader}>
              <GlowText
                text="THREAT ASSESSMENT"
                style={styles.sectionLabel}
                glowColor={Colors.primary}
              />
              <Badge label="LIVE" riskLevel="critical" />
            </View>
            <View style={styles.gaugeRow}>
              <RiskGauge value={threatLevel} size={130} strokeWidth={10} />
              <View style={styles.threatStats}>
                <StatItem
                  label="DEVICES"
                  value={devicesFound.toString()}
                  color={Colors.accent}
                  delay={0}
                />
                <StatItem
                  label="OPEN PORTS"
                  value={openPorts.toString()}
                  color={Colors.warning}
                  delay={100}
                />
                <StatItem
                  label="CRITICAL"
                  value={criticalFindings.toString()}
                  color={Colors.danger}
                  delay={200}
                />
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Quick Actions Grid */}
        <Animated.View entering={FadeInDown.delay(250).duration(500)}>
          <GlowText
            text="AR OPERATIONS"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <QuickActionCard
                key={action.id}
                action={action}
                index={index}
                onPress={() => router.push(action.route as any)}
              />
            ))}
          </View>
        </Animated.View>

        {/* Recent Findings */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <GlowText
            text="RECENT FINDINGS"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <Card style={styles.findingsCard}>
            <FindingRow
              severity="critical"
              title="Unencrypted IoT device detected"
              time="2m ago"
              index={0}
            />
            <FindingRow
              severity="high"
              title="Open SSH port on 192.168.1.45"
              time="8m ago"
              index={1}
            />
            <FindingRow
              severity="medium"
              title="Weak WPA2 configuration"
              time="15m ago"
              index={2}
            />
            <FindingRow
              severity="low"
              title="Firmware update available"
              time="1h ago"
              index={3}
            />
          </Card>
        </Animated.View>

        {/* Network Summary */}
        <Animated.View entering={FadeInDown.delay(550).duration(500)}>
          <GlowText
            text="NETWORK OVERVIEW"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <Card style={styles.networkCard}>
            <View style={styles.networkRow}>
              <View style={styles.networkStat}>
                <Wifi size={20} color={Colors.success} />
                <Animated.Text style={styles.networkValue}>
                  {networkState.wifiNetworks.length || 0}
                </Animated.Text>
                <Animated.Text style={styles.networkLabel}>WiFi</Animated.Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.networkStat}>
                <Signal size={20} color={Colors.accent} />
                <Animated.Text style={styles.networkValue}>
                  {networkState.bleDevices.length || 0}
                </Animated.Text>
                <Animated.Text style={styles.networkLabel}>BLE</Animated.Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.networkStat}>
                <ShieldCheck size={20} color={Colors.primary} />
                <Animated.Text style={styles.networkValue}>0</Animated.Text>
                <Animated.Text style={styles.networkLabel}>Secure</Animated.Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.networkStat}>
                <Warning size={20} color={Colors.danger} />
                <Animated.Text style={styles.networkValue}>0</Animated.Text>
                <Animated.Text style={styles.networkLabel}>Threats</Animated.Text>
              </View>
            </View>
            <Pressable
              style={styles.viewAllButton}
              onPress={() => router.push('/(tabs)/networks')}
            >
              <Animated.Text style={styles.viewAllText}>
                VIEW FULL TOPOLOGY
              </Animated.Text>
              <ChevronRight size={14} color={Colors.primary} />
            </Pressable>
          </Card>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function StatItem({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: string;
  color: string;
  delay: number;
}) {
  return (
    <Animated.View
      entering={FadeInRight.delay(400 + delay).duration(400)}
      style={styles.statItem}
    >
      <Animated.Text style={[styles.statValue, { color }]}>{value}</Animated.Text>
      <Animated.Text style={styles.statLabel}>{label}</Animated.Text>
    </Animated.View>
  );
}

function QuickActionCard({
  action,
  index,
  onPress,
}: {
  action: QuickAction;
  index: number;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(300 + index * 100).duration(400)}>
      <AnimatedPressable
        onPressIn={() => {
          scale.value = withTiming(0.95, { duration: 100 });
        }}
        onPressOut={() => {
          scale.value = withTiming(1, { duration: 200 });
        }}
        onPress={onPress}
        style={[styles.actionCard, animatedStyle]}
      >
        <View style={[styles.actionIconBg, { borderColor: action.color + '40' }]}>
          {action.icon}
        </View>
        <Animated.Text style={styles.actionTitle}>{action.title}</Animated.Text>
        <Animated.Text style={styles.actionSubtitle}>
          {action.subtitle}
        </Animated.Text>
        <View style={[styles.actionBar, { backgroundColor: action.color }]} />
      </AnimatedPressable>
    </Animated.View>
  );
}

function FindingRow({
  severity,
  title,
  time,
  index,
}: {
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  time: string;
  index: number;
}) {
  const severityColors: Record<string, string> = {
    critical: Colors.danger,
    high: Colors.warning,
    medium: Colors.accent,
    low: Colors.info,
  };
  const color = severityColors[severity];

  return (
    <Animated.View
      entering={FadeInRight.delay(500 + index * 80).duration(300)}
      style={styles.findingRow}
    >
      <View style={[styles.findingDot, { backgroundColor: color }]} />
      <View style={styles.findingContent}>
        <Animated.Text style={styles.findingTitle} numberOfLines={1}>
          {title}
        </Animated.Text>
        <Animated.Text style={styles.findingTime}>{time}</Animated.Text>
      </View>
      <Badge
        label={severity.toUpperCase()}
        riskLevel={severity as any}
      />
    </Animated.View>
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
  // Threat card
  threatCard: {
    paddingVertical: Spacing.lg,
  },
  threatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  gaugeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  threatStats: {
    flex: 1,
    marginLeft: Spacing.lg,
    gap: Spacing.md,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.sm,
  },
  statValue: {
    fontSize: FontSizes.xxl,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  statLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 2,
  },
  // Quick actions
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  actionCard: {
    width: (width - Spacing.md * 2 - Spacing.sm) / 2,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    position: 'relative',
    overflow: 'hidden',
  },
  actionIconBg: {
    width: 48,
    height: 48,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    backgroundColor: Colors.background,
  },
  actionTitle: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  // Findings
  findingsCard: {
    paddingVertical: Spacing.sm,
  },
  findingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border + '40',
  },
  findingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: Spacing.sm,
  },
  findingContent: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  findingTitle: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  findingTime: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
  },
  // Network
  networkCard: {
    paddingVertical: Spacing.md,
  },
  networkRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  networkStat: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  networkValue: {
    fontSize: FontSizes.xl,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  networkLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    gap: Spacing.xs,
  },
  viewAllText: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    letterSpacing: 2,
  },
});
