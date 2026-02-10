import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  FadeInDown,
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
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
  LoadingOverlay,
} from '../../src/components/ui';
import {
  ChevronLeft,
  FileText,
  Check,
  Warning,
  ShieldAlert,
  ShieldCheck,
  Scan,
} from '../../src/assets/svg/icons';

type Framework = 'nist' | 'cis' | 'iso';
type ReportType = 'executive' | 'technical' | 'compliance' | 'remediation' | 'training';

interface MockFinding {
  id: number;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  selected: boolean;
}

export default function ReportGenerateScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [step, setStep] = useState(0);
  const [reportType, setReportType] = useState<ReportType>('technical');
  const [framework, setFramework] = useState<Framework>('nist');
  const [title, setTitle] = useState('');
  const [assessor, setAssessor] = useState('');
  const [scope, setScope] = useState('Full Network');
  const [watermark, setWatermark] = useState(true);
  const [redact, setRedact] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [findings, setFindings] = useState<MockFinding[]>([
    { id: 1, title: 'Telnet active on IP camera', severity: 'critical', selected: true },
    { id: 2, title: 'RTSP stream unencrypted', severity: 'critical', selected: true },
    { id: 3, title: 'MQTT broker without auth', severity: 'critical', selected: true },
    { id: 4, title: 'Default SNMP community string', severity: 'high', selected: true },
    { id: 5, title: 'HTTP admin panel on :8080', severity: 'high', selected: true },
    { id: 6, title: 'Default credentials on IoT', severity: 'high', selected: true },
    { id: 7, title: 'Outdated firmware (3 devices)', severity: 'high', selected: true },
    { id: 8, title: 'SSH root login on NAS', severity: 'medium', selected: false },
    { id: 9, title: 'Open WiFi network', severity: 'medium', selected: true },
    { id: 10, title: 'WEP encryption detected', severity: 'medium', selected: true },
    { id: 11, title: 'Excessive BLE range', severity: 'low', selected: false },
    { id: 12, title: 'Missing documentation', severity: 'low', selected: false },
  ]);

  const scanPulse = useSharedValue(0.4);

  React.useEffect(() => {
    scanPulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1200 }),
        withTiming(0.4, { duration: 1200 }),
      ),
      -1,
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: scanPulse.value,
  }));

  const frameworks: { key: Framework; label: string; desc: string }[] = [
    { key: 'nist', label: 'NIST CSF', desc: 'Cybersecurity Framework v2.0' },
    { key: 'cis', label: 'CIS Controls', desc: 'Center for Internet Security v8' },
    { key: 'iso', label: 'ISO 27001', desc: 'Information Security Standard' },
  ];

  const reportTypes: { key: ReportType; label: string; desc: string }[] = [
    { key: 'executive', label: 'EXECUTIVE SUMMARY', desc: 'High-level overview for leadership stakeholders' },
    { key: 'technical', label: 'TECHNICAL FINDINGS', desc: 'Detailed technical assessment with CVE/ATT&CK mapping' },
    { key: 'compliance', label: 'COMPLIANCE REPORT', desc: 'Framework-mapped compliance status and gaps' },
    { key: 'remediation', label: 'REMEDIATION PLAN', desc: 'Prioritized action items with timelines and owners' },
    { key: 'training', label: 'TRAINING MATERIAL', desc: 'Educational content derived from assessment findings' },
  ];

  const toggleFinding = useCallback((id: number) => {
    setFindings(prev =>
      prev.map(f => (f.id === id ? { ...f, selected: !f.selected } : f)),
    );
  }, []);

  const selectedCount = findings.filter(f => f.selected).length;
  const criticalCount = findings.filter(f => f.selected && f.severity === 'critical').length;

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      router.replace('/report/rpt-001' as any);
    }, 3000);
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
        title="GENERATE REPORT"
        leftElement={
          <Pressable onPress={() => router.back()}>
            <ChevronLeft size={22} color={Colors.text} />
          </Pressable>
        }
      />

      {generating && <LoadingOverlay visible={true} message="COMPILING REPORT..." />}

      {/* Step indicators */}
      <Animated.View entering={FadeInDown.delay(50).duration(300)} style={styles.steps}>
        {['TYPE', 'FRAMEWORK', 'DETAILS', 'FINDINGS', 'REVIEW'].map((label, i) => (
          <View key={label} style={styles.stepItem}>
            <View
              style={[
                styles.stepDot,
                i <= step && { backgroundColor: Colors.primary, borderColor: Colors.primary },
                i === step && styles.stepDotActive,
              ]}
            >
              {i < step ? (
                <Check size={10} color={Colors.background} />
              ) : (
                <Animated.Text style={[styles.stepNum, i <= step && { color: Colors.background }]}>
                  {i + 1}
                </Animated.Text>
              )}
            </View>
            <Animated.Text style={[styles.stepLabel, i === step && { color: Colors.primary }]}>
              {label}
            </Animated.Text>
          </View>
        ))}
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Step 0: Report Type */}
        {step === 0 && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <GlowText text="SELECT REPORT TYPE" style={styles.sectionLabel} glowColor={Colors.primary} />
            {reportTypes.map((rt, i) => (
              <Animated.View key={rt.key} entering={FadeInRight.delay(i * 60).duration(300)}>
                <Pressable
                  onPress={() => setReportType(rt.key)}
                  style={[
                    styles.frameworkCard,
                    reportType === rt.key && styles.frameworkActive,
                  ]}
                >
                  <View style={styles.frameworkRadio}>
                    {reportType === rt.key && <View style={styles.frameworkRadioInner} />}
                  </View>
                  <View style={styles.frameworkInfo}>
                    <Animated.Text style={[
                      styles.frameworkLabel,
                      reportType === rt.key && { color: Colors.primary },
                    ]}>
                      {rt.label}
                    </Animated.Text>
                    <Animated.Text style={styles.frameworkDesc}>
                      {rt.desc}
                    </Animated.Text>
                  </View>
                </Pressable>
              </Animated.View>
            ))}
            <Button title="NEXT →" variant="primary" onPress={() => setStep(1)} style={{ marginTop: Spacing.lg }} />
          </Animated.View>
        )}

        {/* Step 1: Framework */}
        {step === 1 && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <GlowText text="SELECT COMPLIANCE FRAMEWORK" style={styles.sectionLabel} glowColor={Colors.primary} />
            {frameworks.map((fw, i) => (
              <Animated.View key={fw.key} entering={FadeInRight.delay(i * 80).duration(300)}>
                <Pressable
                  onPress={() => setFramework(fw.key)}
                  style={[
                    styles.frameworkCard,
                    framework === fw.key && styles.frameworkActive,
                  ]}
                >
                  <View style={styles.frameworkRadio}>
                    {framework === fw.key && <View style={styles.frameworkRadioInner} />}
                  </View>
                  <View style={styles.frameworkInfo}>
                    <Animated.Text style={[
                      styles.frameworkLabel,
                      framework === fw.key && { color: Colors.primary },
                    ]}>
                      {fw.label}
                    </Animated.Text>
                    <Animated.Text style={styles.frameworkDesc}>
                      {fw.desc}
                    </Animated.Text>
                  </View>
                  <ShieldCheck size={22} color={framework === fw.key ? Colors.primary : Colors.textMuted} />
                </Pressable>
              </Animated.View>
            ))}
            <Button
              title="NEXT: DETAILS"
              variant="primary"
              onPress={() => setStep(2)}
              style={{ marginTop: Spacing.xl }}
            />
          </Animated.View>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <GlowText text="REPORT DETAILS" style={styles.sectionLabel} glowColor={Colors.primary} />

            <Animated.Text style={styles.inputLabel}>TITLE</Animated.Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Q1 Security Assessment"
              placeholderTextColor={Colors.textMuted}
            />

            <Animated.Text style={styles.inputLabel}>ASSESSOR</Animated.Text>
            <TextInput
              style={styles.input}
              value={assessor}
              onChangeText={setAssessor}
              placeholder="e.g. AR-SEC Agent"
              placeholderTextColor={Colors.textMuted}
            />

            <Animated.Text style={styles.inputLabel}>SCOPE</Animated.Text>
            <TextInput
              style={styles.input}
              value={scope}
              onChangeText={setScope}
              placeholder="e.g. Full Network"
              placeholderTextColor={Colors.textMuted}
            />

            {/* Toggles */}
            <View style={styles.toggleRow}>
              <Animated.Text style={styles.toggleLabel}>CONFIDENTIAL WATERMARK</Animated.Text>
              <Pressable
                onPress={() => setWatermark(!watermark)}
                style={[styles.toggleSwitch, watermark && styles.toggleActive]}
              >
                <View style={[styles.toggleKnob, watermark && styles.toggleKnobActive]} />
              </Pressable>
            </View>

            <View style={styles.toggleRow}>
              <Animated.Text style={styles.toggleLabel}>AUTO-REDACT MAC ADDRESSES</Animated.Text>
              <Pressable
                onPress={() => setRedact(!redact)}
                style={[styles.toggleSwitch, redact && styles.toggleActive]}
              >
                <View style={[styles.toggleKnob, redact && styles.toggleKnobActive]} />
              </Pressable>
            </View>

            <View style={styles.buttonRow}>
              <Button
                title="BACK"
                variant="outline"
                onPress={() => setStep(1)}
                style={{ flex: 1 }}
              />
              <Button
                title="NEXT: FINDINGS"
                variant="primary"
                onPress={() => setStep(3)}
                style={{ flex: 1 }}
              />
            </View>
          </Animated.View>
        )}

        {/* Step 3: Findings selection */}
        {step === 3 && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <GlowText text="SELECT FINDINGS TO INCLUDE" style={styles.sectionLabel} glowColor={Colors.primary} />
            <Card style={styles.findingsStats}>
              <Animated.Text style={styles.findingsStatText}>
                {selectedCount} of {findings.length} findings selected
                {criticalCount > 0 && (
                  <Animated.Text style={{ color: Colors.danger }}>
                    {' '}// {criticalCount} CRITICAL
                  </Animated.Text>
                )}
              </Animated.Text>
            </Card>

            {findings.map((finding, i) => (
              <Animated.View key={finding.id} entering={FadeInRight.delay(i * 40).duration(250)}>
                <Pressable
                  onPress={() => toggleFinding(finding.id)}
                  style={[
                    styles.findingRow,
                    { borderLeftColor: severityColors[finding.severity] },
                    finding.selected && styles.findingSelected,
                  ]}
                >
                  <View
                    style={[
                      styles.checkbox,
                      finding.selected && styles.checkboxChecked,
                    ]}
                  >
                    {finding.selected && <Check size={10} color={Colors.background} />}
                  </View>
                  <Animated.Text
                    style={[
                      styles.findingText,
                      !finding.selected && styles.findingTextMuted,
                    ]}
                  >
                    {finding.title}
                  </Animated.Text>
                  <Badge label={finding.severity.toUpperCase()} riskLevel={finding.severity} />
                </Pressable>
              </Animated.View>
            ))}

            <View style={styles.buttonRow}>
              <Button
                title="BACK"
                variant="outline"
                onPress={() => setStep(2)}
                style={{ flex: 1 }}
              />
              <Button
                title="NEXT: REVIEW"
                variant="primary"
                onPress={() => setStep(4)}
                style={{ flex: 1 }}
              />
            </View>
          </Animated.View>
        )}

        {/* Step 4: Review & generate */}
        {step === 4 && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <GlowText text="REVIEW & GENERATE" style={styles.sectionLabel} glowColor={Colors.primary} />

            <Card style={styles.reviewCard}>
              <Animated.View style={pulseStyle}>
                <FileText size={32} color={Colors.primary} />
              </Animated.View>

              <View style={styles.reviewGrid}>
                {[
                  { label: 'Type', value: reportTypes.find(r => r.key === reportType)?.label },
                  { label: 'Title', value: title || 'Security Assessment' },
                  { label: 'Framework', value: frameworks.find(f => f.key === framework)?.label },
                  { label: 'Assessor', value: assessor || 'AR-SEC Agent' },
                  { label: 'Scope', value: scope },
                  { label: 'Findings', value: `${selectedCount} selected` },
                  { label: 'Critical', value: String(criticalCount) },
                  { label: 'Watermark', value: watermark ? 'Yes' : 'No' },
                  { label: 'Redaction', value: redact ? 'Enabled' : 'Disabled' },
                ].map((item, i) => (
                  <Animated.View
                    key={item.label}
                    entering={FadeInRight.delay(i * 60).duration(300)}
                    style={styles.reviewItem}
                  >
                    <Animated.Text style={styles.reviewLabel}>{item.label}</Animated.Text>
                    <Animated.Text style={styles.reviewValue}>{item.value}</Animated.Text>
                  </Animated.View>
                ))}
              </View>
            </Card>

            {selectedCount === 0 && (
              <Card variant="danger" style={{ marginTop: Spacing.sm }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
                  <Warning size={16} color={Colors.danger} />
                  <Animated.Text style={{ fontFamily: Fonts.mono, fontSize: FontSizes.xs, color: Colors.danger }}>
                    No findings selected. Go back to add findings.
                  </Animated.Text>
                </View>
              </Card>
            )}

            <View style={styles.buttonRow}>
              <Button
                title="BACK"
                variant="outline"
                onPress={() => setStep(3)}
                style={{ flex: 1 }}
              />
              <Button
                title="GENERATE"
                variant="primary"
                icon={<Scan size={16} color={Colors.background} />}
                onPress={handleGenerate}
                disabled={selectedCount === 0}
                style={{ flex: 1 }}
              />
            </View>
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
  steps: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
  },
  stepDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotActive: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 4,
  },
  stepNum: {
    fontSize: 10,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  stepLabel: {
    fontSize: 8,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  sectionLabel: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 3,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  frameworkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  frameworkActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  frameworkRadio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frameworkRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  frameworkInfo: {
    flex: 1,
  },
  frameworkLabel: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  frameworkDesc: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
  },
  inputLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 2,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontFamily: Fonts.mono,
    fontSize: FontSizes.sm,
    color: Colors.text,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border + '40',
  },
  toggleLabel: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  toggleSwitch: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: Colors.primary + '30',
    borderColor: Colors.primary,
  },
  toggleKnob: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.textMuted,
  },
  toggleKnobActive: {
    backgroundColor: Colors.primary,
    alignSelf: 'flex-end',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
  },
  findingsStats: {
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  findingsStatText: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  findingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    borderLeftWidth: 3,
    padding: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginBottom: 2,
    gap: Spacing.sm,
  },
  findingSelected: {
    backgroundColor: Colors.primary + '08',
  },
  findingText: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.text,
    flex: 1,
  },
  findingTextMuted: {
    color: Colors.textMuted,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  reviewCard: {
    paddingVertical: Spacing.lg,
    alignItems: 'center',
  },
  reviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: Spacing.md,
    width: '100%',
  },
  reviewItem: {
    width: '50%',
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
  },
  reviewLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  reviewValue: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    marginTop: 2,
  },
});
