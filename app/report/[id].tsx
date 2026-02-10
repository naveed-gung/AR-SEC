import React, { useState } from 'react';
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
  Button,
  ScanlineEffect,
} from '../../src/components/ui';
import {
  ChevronLeft,
  Download,
  Share,
  Warning,
  ShieldAlert,
  ShieldCheck,
  Check,
  Clock,
  FileText,
} from '../../src/assets/svg/icons';

// Mock report data
const mockReportDB: Record<string, any> = {
  'rpt-001': {
    id: 'rpt-001',
    title: 'Q1 Security Assessment',
    framework: 'NIST CSF',
    status: 'complete',
    date: '2025-01-15',
    assessor: 'AR-SEC Agent',
    scope: 'Full Network',
    totalFindings: 12,
    critical: 3,
    high: 4,
    medium: 3,
    low: 2,
    summary: 'Assessment identified critical vulnerabilities in IoT segment. Immediate remediation required for 3 critical findings. Network segmentation recommended.',
    findings: [
      { id: 1, title: 'Telnet active on IP camera (192.168.1.67)', severity: 'critical', status: 'open', recommendation: 'Disable Telnet service and enable SSH access only.' },
      { id: 2, title: 'RTSP stream unencrypted', severity: 'critical', status: 'open', recommendation: 'Enable RTSP over TLS or restrict access to VLAN.' },
      { id: 3, title: 'MQTT broker without authentication', severity: 'critical', status: 'open', recommendation: 'Enable MQTT authentication and TLS encryption.' },
      { id: 4, title: 'Default SNMP community string on router', severity: 'high', status: 'open', recommendation: 'Change SNMP community string and use SNMPv3.' },
      { id: 5, title: 'HTTP admin panel exposed on port 8080', severity: 'high', status: 'remediated', recommendation: 'Restrict admin panel access to management VLAN.' },
      { id: 6, title: 'Default credentials on IoT sensor hub', severity: 'high', status: 'open', recommendation: 'Change default credentials immediately.' },
      { id: 7, title: 'Outdated firmware on IoT devices', severity: 'high', status: 'open', recommendation: 'Apply firmware updates from vendor.' },
      { id: 8, title: 'SSH root login enabled on NAS', severity: 'medium', status: 'remediated', recommendation: 'Disable root SSH and use key-based auth.' },
      { id: 9, title: 'Open WiFi network detected', severity: 'medium', status: 'open', recommendation: 'Secure with WPA3 or disable if unused.' },
      { id: 10, title: 'WEP encryption on legacy AP', severity: 'medium', status: 'open', recommendation: 'Upgrade to WPA2/WPA3 immediately.' },
      { id: 11, title: 'Excessive BLE advertising range', severity: 'low', status: 'open', recommendation: 'Reduce BLE TX power to minimum required.' },
      { id: 12, title: 'Missing network documentation', severity: 'low', status: 'open', recommendation: 'Create and maintain network topology docs.' },
    ],
  },
  'rpt-002': {
    id: 'rpt-002',
    title: 'IoT Segment Audit',
    framework: 'CIS Controls',
    status: 'complete',
    date: '2025-01-12',
    assessor: 'AR-SEC Agent',
    scope: 'IoT VLAN',
    totalFindings: 8,
    critical: 2,
    high: 3,
    medium: 2,
    low: 1,
    summary: 'IoT segment contains multiple devices with factory default configurations. High risk of lateral movement into main network.',
    findings: [
      { id: 1, title: 'No network segmentation for IoT', severity: 'critical', status: 'open', recommendation: 'Implement VLAN isolation for IoT devices.' },
      { id: 2, title: 'UPnP enabled on multiple devices', severity: 'critical', status: 'open', recommendation: 'Disable UPnP across all network devices.' },
      { id: 3, title: 'Devices phoning home to unknown IPs', severity: 'high', status: 'open', recommendation: 'Implement egress filtering and inspect traffic.' },
      { id: 4, title: 'No device inventory maintained', severity: 'high', status: 'remediated', recommendation: 'Deploy network discovery and maintain asset list.' },
      { id: 5, title: 'Default passwords on 4 devices', severity: 'high', status: 'open', recommendation: 'Enforce password changes post-deployment.' },
      { id: 6, title: 'Inconsistent patching schedule', severity: 'medium', status: 'open', recommendation: 'Establish regular patching cycle.' },
      { id: 7, title: 'No logging on IoT switches', severity: 'medium', status: 'open', recommendation: 'Enable syslog forwarding to central SIEM.' },
      { id: 8, title: 'MAC addresses not documented', severity: 'low', status: 'open', recommendation: 'Document all MAC addresses in CMDB.' },
    ],
  },
};

const severityColors: Record<string, string> = {
  critical: Colors.danger,
  high: Colors.warning,
  medium: Colors.accent,
  low: Colors.info,
};

const statusIcons: Record<string, React.ReactNode> = {
  open: <Warning size={14} color={Colors.warning} />,
  remediated: <Check size={14} color={Colors.success} />,
};

export default function ReportDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [showRemediated, setShowRemediated] = useState(true);

  const report = mockReportDB[id || 'rpt-001'] || mockReportDB['rpt-001'];
  const findings = showRemediated
    ? report.findings
    : report.findings.filter((f: any) => f.status !== 'remediated');

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header
        title="REPORT"
        leftElement={
          <Pressable onPress={() => router.back()}>
            <ChevronLeft size={22} color={Colors.text} />
          </Pressable>
        }
        rightElement={
          <View style={styles.headerActions}>
            <Pressable style={styles.headerBtn} onPress={() => {}}>
              <Download size={18} color={Colors.primary} />
            </Pressable>
            <Pressable style={styles.headerBtn} onPress={() => {}}>
              <Share size={18} color={Colors.primary} />
            </Pressable>
          </View>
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
        {/* Report header */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <Card style={styles.headerCard}>
            <View style={styles.reportMeta}>
              <FileText size={20} color={Colors.primary} />
              <Badge label={report.status.toUpperCase()} riskLevel={report.status === 'complete' ? 'low' : 'medium'} />
            </View>
            <Animated.Text style={styles.reportTitle}>
              {report.title}
            </Animated.Text>
            <View style={styles.metaGrid}>
              <View style={styles.metaItem}>
                <Animated.Text style={styles.metaLabel}>FRAMEWORK</Animated.Text>
                <Animated.Text style={styles.metaValue}>{report.framework}</Animated.Text>
              </View>
              <View style={styles.metaItem}>
                <Animated.Text style={styles.metaLabel}>DATE</Animated.Text>
                <Animated.Text style={styles.metaValue}>{report.date}</Animated.Text>
              </View>
              <View style={styles.metaItem}>
                <Animated.Text style={styles.metaLabel}>ASSESSOR</Animated.Text>
                <Animated.Text style={styles.metaValue}>{report.assessor}</Animated.Text>
              </View>
              <View style={styles.metaItem}>
                <Animated.Text style={styles.metaLabel}>SCOPE</Animated.Text>
                <Animated.Text style={styles.metaValue}>{report.scope}</Animated.Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Severity breakdown */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <GlowText text="SEVERITY BREAKDOWN" style={styles.sectionLabel} glowColor={Colors.primary} />
          <Card style={styles.severityCard}>
            <View style={styles.severityRow}>
              {[
                { label: 'CRITICAL', count: report.critical, color: Colors.danger },
                { label: 'HIGH', count: report.high, color: Colors.warning },
                { label: 'MEDIUM', count: report.medium, color: Colors.accent },
                { label: 'LOW', count: report.low, color: Colors.info },
              ].map((item, i) => (
                <Animated.View
                  key={item.label}
                  entering={FadeInRight.delay(i * 80).duration(300)}
                  style={styles.severityItem}
                >
                  <Animated.Text style={[styles.severityCount, { color: item.color }]}>
                    {item.count}
                  </Animated.Text>
                  <Animated.Text style={[styles.severityLabel, { color: item.color }]}>
                    {item.label}
                  </Animated.Text>
                </Animated.View>
              ))}
            </View>
          </Card>
        </Animated.View>

        {/* Executive summary */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <GlowText text="EXECUTIVE SUMMARY" style={styles.sectionLabel} glowColor={Colors.primary} />
          <Card style={styles.summaryCard}>
            <Animated.Text style={styles.summaryText}>
              {report.summary}
            </Animated.Text>
          </Card>
        </Animated.View>

        {/* Findings filter */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <View style={styles.findingsHeader}>
            <GlowText text={`FINDINGS (${findings.length})`} style={styles.sectionLabel} glowColor={Colors.primary} />
            <Pressable
              onPress={() => setShowRemediated(!showRemediated)}
              style={styles.filterBtn}
            >
              <Animated.Text style={styles.filterText}>
                {showRemediated ? 'HIDE REMEDIATED' : 'SHOW ALL'}
              </Animated.Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* Findings list */}
        {findings.map((finding: any, i: number) => (
          <Animated.View
            key={finding.id}
            entering={FadeInDown.delay(450 + i * 50).duration(300)}
          >
            <View
              style={[
                styles.findingCard,
                { borderLeftColor: severityColors[finding.severity] },
                finding.status === 'remediated' && styles.findingRemediated,
              ]}
            >
              <View style={styles.findingTop}>
                <View style={styles.findingTitleRow}>
                  {finding.severity === 'critical' ? (
                    <ShieldAlert size={14} color={Colors.danger} />
                  ) : (
                    <Warning size={14} color={severityColors[finding.severity]} />
                  )}
                  <Animated.Text
                    style={[
                      styles.findingTitle,
                      finding.status === 'remediated' && styles.findingTitleStrike,
                    ]}
                  >
                    {finding.title}
                  </Animated.Text>
                </View>
                <View style={styles.findingBadges}>
                  <Badge label={finding.severity.toUpperCase()} riskLevel={finding.severity} />
                  {finding.status === 'remediated' && (
                    <View style={styles.remediatedBadge}>
                      <Check size={10} color={Colors.success} />
                      <Animated.Text style={styles.remediatedText}>FIXED</Animated.Text>
                    </View>
                  )}
                </View>
              </View>
              <View style={styles.recommendationRow}>
                <Animated.Text style={styles.recommendationLabel}>REC:</Animated.Text>
                <Animated.Text style={styles.recommendationText}>
                  {finding.recommendation}
                </Animated.Text>
              </View>
            </View>
          </Animated.View>
        ))}

        {/* Export actions */}
        <Animated.View entering={FadeInDown.delay(600).duration(400)} style={styles.actionsSection}>
          <Button
            title="EXPORT PDF"
            variant="primary"
            icon={<Download size={18} color={Colors.background} />}
            onPress={() => {}}
          />
          <Button
            title="SHARE REPORT"
            variant="outline"
            icon={<Share size={18} color={Colors.primary} />}
            onPress={() => {}}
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
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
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
  reportMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  reportTitle: {
    fontSize: FontSizes.xl,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
    marginBottom: Spacing.md,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  metaItem: {
    width: '47%',
    paddingVertical: Spacing.xs,
  },
  metaLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 2,
  },
  metaValue: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    marginTop: 2,
  },
  severityCard: {
    paddingVertical: Spacing.md,
  },
  severityRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  severityItem: {
    alignItems: 'center',
  },
  severityCount: {
    fontSize: FontSizes.xxl,
    fontFamily: Fonts.mono,
  },
  severityLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    letterSpacing: 1,
    marginTop: 2,
  },
  summaryCard: {
    paddingVertical: Spacing.md,
  },
  summaryText: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.body,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  findingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  filterBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  filterText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    letterSpacing: 1,
  },
  findingCard: {
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    borderLeftWidth: 3,
    padding: Spacing.md,
    marginBottom: Spacing.xs,
  },
  findingRemediated: {
    opacity: 0.6,
  },
  findingTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  findingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    flex: 1,
    paddingRight: Spacing.sm,
  },
  findingTitle: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    flex: 1,
  },
  findingTitleStrike: {
    textDecorationLine: 'line-through',
    color: Colors.textMuted,
  },
  findingBadges: {
    flexDirection: 'row',
    gap: Spacing.xs,
    alignItems: 'center',
  },
  remediatedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    borderWidth: 1,
    borderColor: Colors.success,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  remediatedText: {
    fontSize: 9,
    fontFamily: Fonts.mono,
    color: Colors.success,
  },
  recommendationRow: {
    flexDirection: 'row',
    marginTop: Spacing.xs,
  },
  recommendationLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    marginRight: Spacing.xs,
    letterSpacing: 1,
  },
  recommendationText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
    flex: 1,
    lineHeight: 16,
  },
  actionsSection: {
    marginTop: Spacing.xl,
  },
});
