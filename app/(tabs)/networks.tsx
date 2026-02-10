import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  FadeInDown,
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
} from '../../src/constants/theme';
import { useAppSelector } from '../../src/store/hooks';
import {
  Header,
  Card,
  Button,
  GlowText,
  Badge,
  ScanlineEffect,
} from '../../src/components/ui';
import {
  Wifi,
  WifiOff,
  Bluetooth,
  Router as RouterIcon,
  Server,
  IoT,
  Network as NetworkIcon,
  Signal,
  Lock,
  Unlock,
  Warning,
  ChevronRight,
  Search,
  Target,
} from '../../src/assets/svg/icons';

const { width } = Dimensions.get('window');

type FilterType = 'all' | 'wifi' | 'ble' | 'threats';

interface MockNetwork {
  id: string;
  ssid: string;
  bssid: string;
  signal: number;
  security: string;
  channel: number;
  risk: 'low' | 'medium' | 'high' | 'critical';
  encrypted: boolean;
}

interface MockBleDevice {
  id: string;
  name: string;
  rssi: number;
  type: string;
  risk: 'low' | 'medium' | 'high' | 'critical';
}

const mockNetworks: MockNetwork[] = [
  { id: 'w1', ssid: 'CorpNet-5G', bssid: 'AA:BB:CC:DD:EE:01', signal: -45, security: 'WPA3', channel: 36, risk: 'low', encrypted: true },
  { id: 'w2', ssid: 'IoT-Network', bssid: 'AA:BB:CC:DD:EE:02', signal: -62, security: 'WPA2', channel: 6, risk: 'medium', encrypted: true },
  { id: 'w3', ssid: 'Guest-Open', bssid: 'AA:BB:CC:DD:EE:03', signal: -55, security: 'OPEN', channel: 11, risk: 'critical', encrypted: false },
  { id: 'w4', ssid: 'Printer-Net', bssid: 'AA:BB:CC:DD:EE:04', signal: -78, security: 'WEP', channel: 1, risk: 'high', encrypted: true },
];

const mockBle: MockBleDevice[] = [
  { id: 'b1', name: 'Smart Lock v2', rssi: -40, type: 'lock', risk: 'medium' },
  { id: 'b2', name: 'Temp Sensor', rssi: -65, type: 'sensor', risk: 'low' },
  { id: 'b3', name: 'Unknown Device', rssi: -50, type: 'unknown', risk: 'high' },
];

export default function NetworksScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const signalToPercent = (dbm: number) => Math.min(100, Math.max(0, 100 + dbm));

  const signalColor = (dbm: number) => {
    if (dbm > -50) return Colors.success;
    if (dbm > -70) return Colors.accent;
    if (dbm > -85) return Colors.warning;
    return Colors.danger;
  };

  const filters: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: 'ALL', count: mockNetworks.length + mockBle.length },
    { key: 'wifi', label: 'WiFi', count: mockNetworks.length },
    { key: 'ble', label: 'BLE', count: mockBle.length },
    { key: 'threats', label: 'THREATS', count: 2 },
  ];

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header
        title="NETWORK INTEL"
        rightElement={
          <Pressable onPress={() => router.push('/topology' as any)}>
            <Target size={22} color={Colors.primary} />
          </Pressable>
        }
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter bar */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(300)}
          style={styles.filterRow}
        >
          {filters.map((f) => (
            <Pressable
              key={f.key}
              style={[
                styles.filterChip,
                activeFilter === f.key && styles.filterChipActive,
              ]}
              onPress={() => setActiveFilter(f.key)}
            >
              <Animated.Text
                style={[
                  styles.filterLabel,
                  activeFilter === f.key && styles.filterLabelActive,
                ]}
              >
                {f.label}
              </Animated.Text>
              <View
                style={[
                  styles.filterBadge,
                  activeFilter === f.key && styles.filterBadgeActive,
                ]}
              >
                <Animated.Text style={styles.filterCount}>
                  {f.count}
                </Animated.Text>
              </View>
            </Pressable>
          ))}
        </Animated.View>

        {/* Summary stats */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <Card style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <View style={styles.summaryStat}>
                <Wifi size={18} color={Colors.success} />
                <Animated.Text style={styles.summaryValue}>
                  {mockNetworks.length}
                </Animated.Text>
                <Animated.Text style={styles.summaryLabel}>
                  Networks
                </Animated.Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryStat}>
                <Bluetooth size={18} color={Colors.accent} />
                <Animated.Text style={styles.summaryValue}>
                  {mockBle.length}
                </Animated.Text>
                <Animated.Text style={styles.summaryLabel}>
                  BLE Devices
                </Animated.Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryStat}>
                <Warning size={18} color={Colors.danger} />
                <Animated.Text style={[styles.summaryValue, { color: Colors.danger }]}>
                  2
                </Animated.Text>
                <Animated.Text style={styles.summaryLabel}>
                  Threats
                </Animated.Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* WiFi Networks */}
        {(activeFilter === 'all' || activeFilter === 'wifi' || activeFilter === 'threats') && (
          <Animated.View entering={FadeInDown.delay(300).duration(400)}>
            <GlowText
              text="WiFi NETWORKS"
              style={styles.sectionLabel}
              glowColor={Colors.primary}
            />
            {mockNetworks
              .filter((n) => activeFilter !== 'threats' || n.risk === 'critical' || n.risk === 'high')
              .map((network, i) => (
                <Animated.View
                  key={network.id}
                  entering={FadeInRight.delay(i * 80).duration(300)}
                >
                  <Pressable style={styles.networkRow}>
                    <View style={styles.networkIconContainer}>
                      {network.encrypted ? (
                        <Lock size={18} color={Colors.success} />
                      ) : (
                        <Unlock size={18} color={Colors.danger} />
                      )}
                    </View>
                    <View style={styles.networkInfo}>
                      <View style={styles.networkNameRow}>
                        <Animated.Text style={styles.networkName}>
                          {network.ssid}
                        </Animated.Text>
                        <Badge
                          label={network.security}
                          riskLevel={network.risk}
                        />
                      </View>
                      <View style={styles.networkMeta}>
                        <Animated.Text style={styles.networkMetaText}>
                          CH:{network.channel}
                        </Animated.Text>
                        <Animated.Text style={styles.networkMetaText}>
                          {network.bssid}
                        </Animated.Text>
                      </View>
                      {/* Signal bar */}
                      <View style={styles.signalBarContainer}>
                        <View style={styles.signalBarBg}>
                          <View
                            style={[
                              styles.signalBarFill,
                              {
                                width: `${signalToPercent(network.signal)}%`,
                                backgroundColor: signalColor(network.signal),
                              },
                            ]}
                          />
                        </View>
                        <Animated.Text
                          style={[
                            styles.signalText,
                            { color: signalColor(network.signal) },
                          ]}
                        >
                          {network.signal}dBm
                        </Animated.Text>
                      </View>
                    </View>
                    <ChevronRight size={14} color={Colors.textMuted} />
                  </Pressable>
                </Animated.View>
              ))}
          </Animated.View>
        )}

        {/* BLE Devices */}
        {(activeFilter === 'all' || activeFilter === 'ble' || activeFilter === 'threats') && (
          <Animated.View entering={FadeInDown.delay(400).duration(400)}>
            <GlowText
              text="BLE DEVICES"
              style={styles.sectionLabel}
              glowColor={Colors.primary}
            />
            {mockBle
              .filter((d) => activeFilter !== 'threats' || d.risk === 'critical' || d.risk === 'high')
              .map((device, i) => (
                <Animated.View
                  key={device.id}
                  entering={FadeInRight.delay(i * 80).duration(300)}
                >
                  <Pressable style={styles.networkRow}>
                    <View style={styles.networkIconContainer}>
                      <Bluetooth size={18} color={Colors.accent} />
                    </View>
                    <View style={styles.networkInfo}>
                      <View style={styles.networkNameRow}>
                        <Animated.Text style={styles.networkName}>
                          {device.name}
                        </Animated.Text>
                        <Badge
                          label={device.risk.toUpperCase()}
                          riskLevel={device.risk}
                        />
                      </View>
                      <View style={styles.signalBarContainer}>
                        <View style={styles.signalBarBg}>
                          <View
                            style={[
                              styles.signalBarFill,
                              {
                                width: `${signalToPercent(device.rssi)}%`,
                                backgroundColor: signalColor(device.rssi),
                              },
                            ]}
                          />
                        </View>
                        <Animated.Text
                          style={[
                            styles.signalText,
                            { color: signalColor(device.rssi) },
                          ]}
                        >
                          {device.rssi}dBm
                        </Animated.Text>
                      </View>
                    </View>
                    <ChevronRight size={14} color={Colors.textMuted} />
                  </Pressable>
                </Animated.View>
              ))}
          </Animated.View>
        )}

        {/* Channel Congestion Visualization (SRS REQ-NET-005) */}
        {(activeFilter === 'all' || activeFilter === 'wifi') && (
          <Animated.View entering={FadeInDown.delay(450).duration(400)}>
            <GlowText
              text="CHANNEL CONGESTION"
              style={styles.sectionLabel}
              glowColor={Colors.primary}
            />
            <Card style={styles.congestionCard}>
              {/* 2.4 GHz channels */}
              <Animated.Text style={styles.congestionBand}>2.4 GHz</Animated.Text>
              <View style={styles.channelRow}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((ch) => {
                  const networksOnChannel = mockNetworks.filter(
                    (n) => n.channel === ch
                  );
                  const load = Math.min(1, networksOnChannel.length / 2);
                  const barColor =
                    load > 0.6
                      ? Colors.danger
                      : load > 0.3
                        ? Colors.warning
                        : load > 0
                          ? Colors.success
                          : Colors.border;
                  return (
                    <View key={`2g-${ch}`} style={styles.channelCol}>
                      <View style={styles.channelBarBg}>
                        <View
                          style={[
                            styles.channelBarFill,
                            {
                              height: `${Math.max(load * 100, 4)}%`,
                              backgroundColor: barColor,
                            },
                          ]}
                        />
                      </View>
                      <Animated.Text style={styles.channelNum}>{ch}</Animated.Text>
                    </View>
                  );
                })}
              </View>
              {/* 5 GHz channels (common) */}
              <Animated.Text style={[styles.congestionBand, { marginTop: Spacing.sm }]}>
                5 GHz
              </Animated.Text>
              <View style={styles.channelRow}>
                {[36, 40, 44, 48, 52, 56, 60, 64, 149, 153, 157, 161].map((ch) => {
                  const networksOnChannel = mockNetworks.filter(
                    (n) => n.channel === ch
                  );
                  const load = Math.min(1, networksOnChannel.length / 2);
                  const barColor =
                    load > 0.6
                      ? Colors.danger
                      : load > 0.3
                        ? Colors.warning
                        : load > 0
                          ? Colors.success
                          : Colors.border;
                  return (
                    <View key={`5g-${ch}`} style={styles.channelCol}>
                      <View style={styles.channelBarBg}>
                        <View
                          style={[
                            styles.channelBarFill,
                            {
                              height: `${Math.max(load * 100, 4)}%`,
                              backgroundColor: barColor,
                            },
                          ]}
                        />
                      </View>
                      <Animated.Text style={[styles.channelNum, { fontSize: 7 }]}>
                        {ch}
                      </Animated.Text>
                    </View>
                  );
                })}
              </View>
              <View style={styles.congestionLegend}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: Colors.success }]} />
                  <Animated.Text style={styles.legendText}>Low</Animated.Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: Colors.warning }]} />
                  <Animated.Text style={styles.legendText}>Medium</Animated.Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: Colors.danger }]} />
                  <Animated.Text style={styles.legendText}>High</Animated.Text>
                </View>
              </View>
            </Card>
          </Animated.View>
        )}

        {/* Topology button */}
        <Animated.View entering={FadeInDown.delay(500).duration(400)} style={styles.topoSection}>
          <Button
            title="VIEW 3D TOPOLOGY"
            variant="outline"
            icon={<NetworkIcon size={18} color={Colors.primary} />}
            onPress={() => router.push('/topology' as any)}
          />
        </Animated.View>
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
  // Filters
  filterRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  filterChip: {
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
  filterChipActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '15',
  },
  filterLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  filterLabelActive: {
    color: Colors.primary,
  },
  filterBadge: {
    backgroundColor: Colors.border,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 2,
  },
  filterBadgeActive: {
    backgroundColor: Colors.primary + '30',
  },
  filterCount: {
    fontSize: 9,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  // Summary
  summaryCard: {
    paddingVertical: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  summaryStat: {
    alignItems: 'center',
    gap: 4,
  },
  summaryValue: {
    fontSize: FontSizes.xl,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  summaryLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  summaryDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
  },
  // Network rows
  networkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.xs,
    gap: Spacing.sm,
  },
  networkIconContainer: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  networkInfo: {
    flex: 1,
  },
  networkNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  networkName: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    flex: 1,
  },
  networkMeta: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: 4,
  },
  networkMetaText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  signalBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  signalBarBg: {
    flex: 1,
    height: 3,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  signalBarFill: {
    height: '100%',
  },
  signalText: {
    fontSize: 9,
    fontFamily: Fonts.mono,
    width: 48,
    textAlign: 'right',
  },
  // Topology
  topoSection: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  // Channel congestion
  congestionCard: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
  },
  congestionBand: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
    marginBottom: 6,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    height: 54,
  },
  channelCol: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  channelBarBg: {
    width: '80%',
    height: 40,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  channelBarFill: {
    width: '100%',
  },
  channelNum: {
    fontSize: 8,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
  },
  congestionLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  legendText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
});
