import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, {
  FadeInDown,
  FadeInRight,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
} from '../../src/constants/theme';
import {
  Header,
  Card,
  Badge,
  GlowText,
  RiskGauge,
  Button,
  ScanlineEffect,
} from '../../src/components/ui';
import {
  ChevronLeft,
  Wifi,
  Bluetooth,
  Router as RouterIcon,
  Server,
  IoT,
  Lock,
  Unlock,
  Warning,
  Check,
  ShieldAlert,
  ShieldCheck,
  Camera,
  Signal,
} from '../../src/assets/svg/icons';

// Mock device data (in production, fetched from Redux store / DB)
const mockDeviceDB: Record<string, any> = {
  '1': {
    name: 'Office Router',
    type: 'router',
    ip: '192.168.1.1',
    mac: 'AA:BB:CC:DD:EE:01',
    vendor: 'Cisco Systems',
    risk: 42,
    riskLevel: 'medium',
    ports: [
      { port: 22, service: 'SSH', status: 'open', risk: 'low' },
      { port: 80, service: 'HTTP', status: 'open', risk: 'medium' },
      { port: 443, service: 'HTTPS', status: 'open', risk: 'low' },
      { port: 8080, service: 'HTTP-Alt', status: 'open', risk: 'high' },
    ],
    findings: [
      { title: 'HTTP admin panel exposed', severity: 'high' },
      { title: 'Default SNMP community string', severity: 'medium' },
    ],
    firmware: 'IOS 15.7.3',
    lastSeen: '2m ago',
    firstSeen: '2025-01-10',
  },
  '2': {
    name: 'IoT Sensor Hub',
    type: 'iot',
    ip: '192.168.1.23',
    mac: 'AA:BB:CC:DD:EE:02',
    vendor: 'Unknown',
    risk: 78,
    riskLevel: 'high',
    ports: [
      { port: 80, service: 'HTTP', status: 'open', risk: 'critical' },
      { port: 1883, service: 'MQTT', status: 'open', risk: 'high' },
    ],
    findings: [
      { title: 'No encryption on MQTT', severity: 'critical' },
      { title: 'Default credentials active', severity: 'high' },
      { title: 'Outdated firmware', severity: 'medium' },
    ],
    firmware: 'v1.2.0 (outdated)',
    lastSeen: '5m ago',
    firstSeen: '2025-01-12',
  },
  '3': {
    name: 'NAS Server',
    type: 'server',
    ip: '192.168.1.50',
    mac: 'AA:BB:CC:DD:EE:03',
    vendor: 'Synology',
    risk: 35,
    riskLevel: 'medium',
    ports: [
      { port: 443, service: 'HTTPS', status: 'open', risk: 'low' },
      { port: 5000, service: 'Web UI', status: 'open', risk: 'low' },
      { port: 22, service: 'SSH', status: 'open', risk: 'low' },
    ],
    findings: [
      { title: 'SSH allows root login', severity: 'medium' },
    ],
    firmware: 'DSM 7.2.1',
    lastSeen: '1m ago',
    firstSeen: '2025-01-08',
  },
  '4': {
    name: 'Smart Camera',
    type: 'iot',
    ip: '192.168.1.67',
    mac: 'AA:BB:CC:DD:EE:04',
    vendor: 'Generic',
    risk: 92,
    riskLevel: 'critical',
    ports: [
      { port: 80, service: 'HTTP', status: 'open', risk: 'critical' },
      { port: 554, service: 'RTSP', status: 'open', risk: 'critical' },
      { port: 23, service: 'Telnet', status: 'open', risk: 'critical' },
    ],
    findings: [
      { title: 'Telnet enabled with default password', severity: 'critical' },
      { title: 'RTSP stream unencrypted', severity: 'critical' },
      { title: 'No firmware update mechanism', severity: 'high' },
      { title: 'Known CVE-2024-XXXX', severity: 'critical' },
    ],
    firmware: 'v0.9.3 (EOL)',
    lastSeen: '30s ago',
    firstSeen: '2025-01-15',
  },
};

export default function DeviceDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();

  const device = mockDeviceDB[id || '1'] || mockDeviceDB['1'];

  const typeIcons: Record<string, React.ReactNode> = {
    router: <RouterIcon size={24} color={Colors.accent} />,
    server: <Server size={24} color={Colors.info} />,
    iot: <IoT size={24} color={Colors.warning} />,
  };

  const severityColors: Record<string, string> = {
    critical: Colors.danger,
    high: Colors.warning,
    medium: Colors.accent,
    low: Colors.info,
  };

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header
        title="DEVICE INTEL"
        leftElement={
          <Pressable onPress={() => router.back()}>
            <ChevronLeft size={22} color={Colors.text} />
          </Pressable>
        }
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Device header */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <Card variant={device.riskLevel === 'critical' ? 'danger' : 'default'} style={styles.headerCard}>
            <View style={styles.deviceHeader}>
              <View style={styles.deviceIconLarge}>
                {typeIcons[device.type] || <IoT size={24} color={Colors.textMuted} />}
              </View>
              <View style={styles.deviceHeaderInfo}>
                <Animated.Text style={styles.deviceName}>
                  {device.name}
                </Animated.Text>
                <Animated.Text style={styles.deviceIp}>
                  {device.ip} // {device.mac}
                </Animated.Text>
                <View style={styles.deviceMetaRow}>
                  <Badge label={device.type.toUpperCase()} riskLevel="info" />
                  <Badge label={device.riskLevel.toUpperCase()} riskLevel={device.riskLevel} />
                </View>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Risk gauge */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <Card style={styles.riskCard}>
            <View style={styles.riskRow}>
              <RiskGauge value={device.risk} size={100} strokeWidth={8} />
              <View style={styles.riskInfo}>
                <GlowText text="THREAT LEVEL" style={styles.sectionLabel} glowColor={Colors.primary} />
                <Animated.Text style={[styles.riskScore, { color: severityColors[device.riskLevel] }]}>
                  {device.risk}/100
                </Animated.Text>
                <Animated.Text style={styles.riskMeta}>
                  Vendor: {device.vendor}
                </Animated.Text>
                <Animated.Text style={styles.riskMeta}>
                  Firmware: {device.firmware}
                </Animated.Text>
                <Animated.Text style={styles.riskMeta}>
                  Last seen: {device.lastSeen}
                </Animated.Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Open ports */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <GlowText text="OPEN PORTS" style={styles.sectionLabel} glowColor={Colors.primary} />
          <Card style={styles.portsCard}>
            {device.ports.map((port: any, i: number) => (
              <Animated.View
                key={port.port}
                entering={FadeInRight.delay(i * 60).duration(300)}
                style={styles.portRow}
              >
                <View style={[styles.portDot, { backgroundColor: severityColors[port.risk] }]} />
                <Animated.Text style={styles.portNumber}>
                  :{port.port}
                </Animated.Text>
                <Animated.Text style={styles.portService}>
                  {port.service}
                </Animated.Text>
                <Badge label={port.risk.toUpperCase()} riskLevel={port.risk} />
              </Animated.View>
            ))}
          </Card>
        </Animated.View>

        {/* Findings */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <GlowText text="SECURITY FINDINGS" style={styles.sectionLabel} glowColor={Colors.primary} />
          {device.findings.map((finding: any, i: number) => (
            <Animated.View
              key={i}
              entering={FadeInRight.delay(i * 80).duration(300)}
              style={[
                styles.findingCard,
                { borderLeftColor: severityColors[finding.severity] },
              ]}
            >
              <View style={styles.findingHeader}>
                {finding.severity === 'critical' ? (
                  <ShieldAlert size={16} color={Colors.danger} />
                ) : (
                  <Warning size={16} color={severityColors[finding.severity]} />
                )}
                <Animated.Text style={styles.findingTitle}>
                  {finding.title}
                </Animated.Text>
              </View>
              <Badge label={finding.severity.toUpperCase()} riskLevel={finding.severity} />
            </Animated.View>
          ))}
        </Animated.View>

        {/* Actions */}
        <Animated.View entering={FadeInDown.delay(500).duration(400)} style={styles.actionsSection}>
          <Button
            title="VIEW IN AR"
            variant="primary"
            icon={<Camera size={18} color={Colors.background} />}
            onPress={() => router.push('/ar/device-scan')}
          />
          <Button
            title="ADD TO REPORT"
            variant="outline"
            onPress={() => router.push('/report/generate' as any)}
            style={{ marginTop: Spacing.sm }}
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
  headerCard: {
    paddingVertical: Spacing.lg,
  },
  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  deviceIconLarge: {
    width: 56,
    height: 56,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  deviceHeaderInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  deviceIp: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
    marginBottom: Spacing.xs,
  },
  deviceMetaRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  riskCard: {
    paddingVertical: Spacing.lg,
    marginTop: Spacing.md,
  },
  riskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  riskInfo: {
    flex: 1,
  },
  riskScore: {
    fontSize: FontSizes.xxl,
    fontFamily: Fonts.mono,
    marginBottom: Spacing.sm,
  },
  riskMeta: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
  },
  portsCard: {
    paddingVertical: Spacing.sm,
  },
  portRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border + '40',
    gap: Spacing.sm,
  },
  portDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  portNumber: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    width: 50,
  },
  portService: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    flex: 1,
  },
  findingCard: {
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    borderLeftWidth: 3,
    padding: Spacing.md,
    marginBottom: Spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  findingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  findingTitle: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    flex: 1,
  },
  actionsSection: {
    marginTop: Spacing.xl,
  },
});
