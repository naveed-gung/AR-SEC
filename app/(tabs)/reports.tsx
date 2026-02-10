import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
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
  Report as ReportIcon,
  Export,
  Share,
  Edit,
  Trash,
  ChevronRight,
  Warning,
  Check,
  ShieldCheck,
} from '../../src/assets/svg/icons';

type ReportStatus = 'draft' | 'complete' | 'exported';

interface MockReport {
  id: string;
  title: string;
  date: string;
  status: ReportStatus;
  findingsCount: number;
  criticalCount: number;
  framework: string;
}

const mockReports: MockReport[] = [
  {
    id: 'r1',
    title: 'Office Network Assessment',
    date: '2025-01-15 14:30',
    status: 'complete',
    findingsCount: 12,
    criticalCount: 2,
    framework: 'NIST CSF',
  },
  {
    id: 'r2',
    title: 'IoT Device Audit Q1',
    date: '2025-01-14 09:15',
    status: 'exported',
    findingsCount: 8,
    criticalCount: 1,
    framework: 'CIS Controls',
  },
  {
    id: 'r3',
    title: 'Wireless Security Check',
    date: '2025-01-13 16:45',
    status: 'draft',
    findingsCount: 5,
    criticalCount: 0,
    framework: 'ISO 27001',
  },
  {
    id: 'r4',
    title: 'Penetration Test Summary',
    date: '2025-01-10 11:00',
    status: 'complete',
    findingsCount: 15,
    criticalCount: 4,
    framework: 'NIST CSF',
  },
];

const statusConfig: Record<ReportStatus, { color: string; label: string }> = {
  draft: { color: Colors.textMuted, label: 'DRAFT' },
  complete: { color: Colors.success, label: 'COMPLETE' },
  exported: { color: Colors.accent, label: 'EXPORTED' },
};

export default function ReportsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const reportState = useAppSelector((s) => s.report);

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header title="REPORTS" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick stats */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <Card style={styles.statsCard}>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Animated.Text style={styles.statValue}>
                  {mockReports.length}
                </Animated.Text>
                <Animated.Text style={styles.statLabel}>TOTAL</Animated.Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Animated.Text style={[styles.statValue, { color: Colors.success }]}>
                  {mockReports.filter((r) => r.status === 'complete').length}
                </Animated.Text>
                <Animated.Text style={styles.statLabel}>COMPLETE</Animated.Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Animated.Text style={[styles.statValue, { color: Colors.danger }]}>
                  {mockReports.reduce((sum, r) => sum + r.criticalCount, 0)}
                </Animated.Text>
                <Animated.Text style={styles.statLabel}>CRITICAL</Animated.Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Generate button */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(400)}
          style={styles.generateSection}
        >
          <Button
            title="GENERATE NEW REPORT"
            variant="primary"
            icon={<ReportIcon size={18} color={Colors.background} />}
            onPress={() => router.push('/report/generate' as any)}
          />
        </Animated.View>

        {/* Reports list */}
        <GlowText
          text="ASSESSMENT REPORTS"
          style={styles.sectionLabel}
          glowColor={Colors.primary}
        />

        {mockReports.map((report, i) => (
          <Animated.View
            key={report.id}
            entering={FadeInRight.delay(300 + i * 80).duration(300)}
          >
            <Pressable
              style={styles.reportCard}
              onPress={() => router.push(`/report/${report.id}` as any)}
            >
              <View style={styles.reportHeader}>
                <View style={styles.reportTitleRow}>
                  <ShieldCheck size={16} color={statusConfig[report.status].color} />
                  <Animated.Text style={styles.reportTitle} numberOfLines={1}>
                    {report.title}
                  </Animated.Text>
                </View>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: statusConfig[report.status].color },
                  ]}
                />
              </View>

              <View style={styles.reportMeta}>
                <Animated.Text style={styles.reportDate}>
                  {report.date}
                </Animated.Text>
                <Animated.Text style={styles.reportFramework}>
                  {report.framework}
                </Animated.Text>
              </View>

              <View style={styles.reportFooter}>
                <View style={styles.reportStats}>
                  <View style={styles.reportStat}>
                    <Animated.Text style={styles.reportStatValue}>
                      {report.findingsCount}
                    </Animated.Text>
                    <Animated.Text style={styles.reportStatLabel}>
                      Findings
                    </Animated.Text>
                  </View>
                  {report.criticalCount > 0 && (
                    <View style={styles.reportStat}>
                      <Animated.Text
                        style={[styles.reportStatValue, { color: Colors.danger }]}
                      >
                        {report.criticalCount}
                      </Animated.Text>
                      <Animated.Text style={styles.reportStatLabel}>
                        Critical
                      </Animated.Text>
                    </View>
                  )}
                </View>
                <Badge
                  label={statusConfig[report.status].label}
                  riskLevel={
                    report.status === 'complete'
                      ? 'low'
                      : report.status === 'draft'
                      ? 'info'
                      : 'low'
                  }
                />
              </View>

              {/* Bottom accent bar */}
              <View
                style={[
                  styles.reportAccent,
                  {
                    backgroundColor:
                      report.criticalCount > 0 ? Colors.danger : Colors.success,
                  },
                ]}
              />
            </Pressable>
          </Animated.View>
        ))}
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
    marginTop: Spacing.md,
  },
  // Stats
  statsCard: {
    paddingVertical: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  stat: {
    alignItems: 'center',
    gap: 4,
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
    letterSpacing: 1,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
  },
  // Generate
  generateSection: {
    marginTop: Spacing.md,
  },
  // Report cards
  reportCard: {
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  reportTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    flex: 1,
  },
  reportTitle: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  reportMeta: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.sm,
  },
  reportDate: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  reportFramework: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.accent,
    letterSpacing: 1,
  },
  reportFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reportStats: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  reportStat: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  reportStatValue: {
    fontSize: FontSizes.md,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  reportStatLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  reportAccent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
  },
});
