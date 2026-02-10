import React, { useEffect, useState } from 'react';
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
  FadeIn,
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
import { useAppDispatch, useAppSelector } from '../../src/store/hooks';
import { startSession, stopSession } from '../../src/store/slices/arSlice';
import {
  setActiveFramework,
  toggleChecklistItem,
} from '../../src/store/slices/auditSlice';
import { ComplianceFramework } from '../../src/constants/compliance';
import { Badge, Button, Card, GlowText } from '../../src/components/ui';
import {
  Close,
  Audit,
  ShieldCheck,
  ShieldAlert,
  Check,
  Warning,
  ChevronRight,
  Camera,
} from '../../src/assets/svg/icons';
import ARWatermark from '../../src/components/ar/ARWatermark';

const { width, height } = Dimensions.get('window');

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  checked: boolean;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

const auditChecklist: ChecklistItem[] = [
  {
    id: 'c1',
    title: 'Network Segmentation',
    description: 'Verify IoT devices are on isolated VLAN',
    checked: false,
    severity: 'critical',
  },
  {
    id: 'c2',
    title: 'Encryption Standards',
    description: 'All WiFi networks use WPA3 or WPA2-AES',
    checked: false,
    severity: 'critical',
  },
  {
    id: 'c3',
    title: 'Default Credentials',
    description: 'No devices using factory default passwords',
    checked: false,
    severity: 'high',
  },
  {
    id: 'c4',
    title: 'Firmware Updates',
    description: 'All devices running latest firmware',
    checked: false,
    severity: 'high',
  },
  {
    id: 'c5',
    title: 'Access Control',
    description: 'Physical access points secured',
    checked: false,
    severity: 'medium',
  },
  {
    id: 'c6',
    title: 'Logging Enabled',
    description: 'Network traffic logging active',
    checked: false,
    severity: 'medium',
  },
  {
    id: 'c7',
    title: 'Backup Verification',
    description: 'Configuration backups current',
    checked: false,
    severity: 'low',
  },
];

export default function ARGuidedAuditScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const [checklist, setChecklist] = useState(auditChecklist);
  const [selectedFramework, setSelectedFramework] = useState<string>('NIST CSF');

  const hudOpacity = useSharedValue(0);
  const progressAnim = useSharedValue(0);

  useEffect(() => {
    dispatch(startSession('guided-audit'));
    hudOpacity.value = withTiming(1, { duration: 600 });
    return () => {
      dispatch(stopSession());
    };
  }, []);

  useEffect(() => {
    const completed = checklist.filter((c) => c.checked).length;
    const pct = (completed / checklist.length) * 100;
    progressAnim.value = withTiming(pct, { duration: 400 });
  }, [checklist]);

  const toggleItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const completed = checklist.filter((c) => c.checked).length;
  const total = checklist.length;
  const progressPct = (completed / total) * 100;

  const hudStyle = useAnimatedStyle(() => ({
    opacity: hudOpacity.value,
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progressAnim.value}%` as any,
  }));

  const severityColors: Record<string, string> = {
    critical: Colors.danger,
    high: Colors.warning,
    medium: Colors.accent,
    low: Colors.info,
  };

  const frameworks = ['NIST CSF', 'CIS Controls', 'ISO 27001'];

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
              text="GUIDED AUDIT"
              style={styles.modeLabel}
              glowColor={Colors.primary}
            />
            <Badge label="IN PROGRESS" riskLevel="info" />
          </View>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + 16 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Framework selector */}
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <GlowText
              text="COMPLIANCE FRAMEWORK"
              style={styles.sectionLabel}
              glowColor={Colors.primary}
            />
            <View style={styles.frameworkRow}>
              {frameworks.map((fw) => (
                <Pressable
                  key={fw}
                  style={[
                    styles.frameworkChip,
                    selectedFramework === fw && styles.frameworkChipActive,
                  ]}
                  onPress={() => setSelectedFramework(fw)}
                >
                  <Animated.Text
                    style={[
                      styles.frameworkLabel,
                      selectedFramework === fw && styles.frameworkLabelActive,
                    ]}
                  >
                    {fw}
                  </Animated.Text>
                </Pressable>
              ))}
            </View>
          </Animated.View>

          {/* Progress */}
          <Animated.View entering={FadeInDown.delay(200).duration(400)}>
            <Card style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <Audit size={20} color={Colors.primary} />
                <Animated.Text style={styles.progressText}>
                  {completed} / {total} CHECKS COMPLETE
                </Animated.Text>
                <Animated.Text style={styles.progressPct}>
                  {Math.round(progressPct)}%
                </Animated.Text>
              </View>
              <View style={styles.progressBar}>
                <Animated.View
                  style={[
                    styles.progressFill,
                    progressStyle,
                    {
                      backgroundColor:
                        progressPct === 100
                          ? Colors.success
                          : progressPct > 50
                          ? Colors.accent
                          : Colors.primary,
                    },
                  ]}
                />
              </View>
            </Card>
          </Animated.View>

          {/* Checklist */}
          <GlowText
            text="AUDIT CHECKLIST"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />

          {checklist.map((item, i) => (
            <Animated.View
              key={item.id}
              entering={FadeInRight.delay(300 + i * 60).duration(300)}
            >
              <Pressable
                style={[
                  styles.checklistRow,
                  item.checked && styles.checklistRowComplete,
                ]}
                onPress={() => toggleItem(item.id)}
              >
                <View
                  style={[
                    styles.checkbox,
                    item.checked && styles.checkboxChecked,
                  ]}
                >
                  {item.checked && (
                    <Check size={14} color={Colors.background} />
                  )}
                </View>
                <View style={styles.checklistInfo}>
                  <View style={styles.checklistTitleRow}>
                    <Animated.Text
                      style={[
                        styles.checklistTitle,
                        item.checked && styles.checklistTitleComplete,
                      ]}
                    >
                      {item.title}
                    </Animated.Text>
                    <View
                      style={[
                        styles.severityDot,
                        { backgroundColor: severityColors[item.severity] },
                      ]}
                    />
                  </View>
                  <Animated.Text style={styles.checklistDesc}>
                    {item.description}
                  </Animated.Text>
                </View>
              </Pressable>
            </Animated.View>
          ))}

          {/* Complete audit button */}
          {completed === total && (
            <Animated.View entering={FadeInDown.duration(400)} style={styles.completeSection}>
              <Button
                title="GENERATE AUDIT REPORT"
                variant="primary"
                icon={<ShieldCheck size={18} color={Colors.background} />}
                onPress={() => router.push('/report/generate' as any)}
              />
            </Animated.View>
          )}
        </ScrollView>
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
    opacity: 0.95,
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
  // Framework
  frameworkRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  frameworkChip: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  frameworkChipActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '15',
  },
  frameworkLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  frameworkLabelActive: {
    color: Colors.primary,
  },
  // Progress
  progressCard: {
    paddingVertical: Spacing.md,
    marginTop: Spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  progressText: {
    flex: 1,
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  progressPct: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.primary,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  // Checklist
  checklistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.xs,
    gap: Spacing.sm,
  },
  checklistRowComplete: {
    borderColor: Colors.success + '40',
    backgroundColor: Colors.success + '08',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  checkboxChecked: {
    borderColor: Colors.success,
    backgroundColor: Colors.success,
  },
  checklistInfo: {
    flex: 1,
  },
  checklistTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  checklistTitle: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
    flex: 1,
  },
  checklistTitleComplete: {
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  checklistDesc: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  severityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginLeft: 8,
  },
  // Complete
  completeSection: {
    marginTop: Spacing.lg,
  },
});
