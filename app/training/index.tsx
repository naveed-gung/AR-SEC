import React, { useState, useEffect } from 'react';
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
  withRepeat,
  withSequence,
  Easing,
  runOnJS,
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
  ShieldCheck,
  Warning,
  Lock,
  Wifi,
  Bluetooth,
  Signal,
  Check,
  Crosshair,
  Radar,
  Camera,
  Target,
} from '../../src/assets/svg/icons';

const { width } = Dimensions.get('window');

interface TrainingModule {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  icon: React.ReactNode;
  steps: string[];
  xp: number;
}

const modules: TrainingModule[] = [
  {
    id: 'wifi-recon',
    title: 'WiFi Reconnaissance',
    description: 'Learn to identify and analyze wireless networks, detect rogue APs, and map signal coverage.',
    difficulty: 'beginner',
    duration: '15 min',
    icon: <Wifi size={24} color={Colors.info} />,
    steps: [
      'Initialize WiFi scanner module',
      'Identify all nearby networks',
      'Classify security protocols',
      'Detect potential rogue APs',
      'Map signal strength zones',
      'Generate WiFi recon report',
    ],
    xp: 100,
  },
  {
    id: 'ble-analysis',
    title: 'BLE Device Analysis',
    description: 'Discover Bluetooth Low Energy devices, inspect services, and identify security gaps.',
    difficulty: 'beginner',
    duration: '12 min',
    icon: <Bluetooth size={24} color={Colors.accent} />,
    steps: [
      'Enable BLE scanner',
      'Discover nearby BLE devices',
      'Inspect advertised services',
      'Check pairing security',
      'Identify vulnerable devices',
    ],
    xp: 80,
  },
  {
    id: 'ar-threat-id',
    title: 'AR Threat Identification',
    description: 'Use AR overlay to visually identify and tag threats in your environment in real-time.',
    difficulty: 'intermediate',
    duration: '20 min',
    icon: <Crosshair size={24} color={Colors.warning} />,
    steps: [
      'Calibrate AR camera system',
      'Scan environment for devices',
      'Tag devices with risk levels',
      'Identify open ports visually',
      'Mark vulnerable entry points',
      'Document AR threat landscape',
      'Review threat overlay summary',
    ],
    xp: 200,
  },
  {
    id: 'network-mapping',
    title: 'Network Topology Mapping',
    description: 'Build a 3D network topology from discovered devices and visualize attack surfaces.',
    difficulty: 'intermediate',
    duration: '25 min',
    icon: <Radar size={24} color={Colors.primary} />,
    steps: [
      'Run full network discovery',
      'Identify network segments',
      'Map device connections',
      'Visualize in 3D topology',
      'Identify attack paths',
      'Generate network map report',
    ],
    xp: 250,
  },
  {
    id: 'compliance-audit',
    title: 'Compliance Audit Drill',
    description: 'Practice running a full compliance audit against NIST/CIS/ISO frameworks.',
    difficulty: 'advanced',
    duration: '30 min',
    icon: <ShieldCheck size={24} color={Colors.success} />,
    steps: [
      'Select compliance framework',
      'Configure audit parameters',
      'Run automated scans',
      'Verify each control item',
      'Document deviations',
      'Create remediation plan',
      'Generate compliance report',
      'Calculate compliance score',
    ],
    xp: 350,
  },
  {
    id: 'incident-response',
    title: 'Incident Response Sim',
    description: 'Simulated breach scenario requiring identification, containment, and remediation.',
    difficulty: 'advanced',
    duration: '35 min',
    icon: <Warning size={24} color={Colors.danger} />,
    steps: [
      'Detect anomalous activity',
      'Identify compromised device',
      'Isolate affected segment',
      'Capture forensic evidence',
      'Analyze attack vectors',
      'Implement countermeasures',
      'Restore normal operations',
      'Write incident report',
      'Conduct post-mortem review',
    ],
    xp: 500,
  },
  {
    id: 'physical-security',
    title: 'Physical Security Audit',
    description: 'Use AR to assess physical security controls: server room access, cable security, and device placement.',
    difficulty: 'intermediate',
    duration: '20 min',
    icon: <Camera size={24} color={Colors.info} />,
    steps: [
      'Survey physical entry points',
      'Check badge/access readers',
      'Inspect server room locks',
      'Verify cable management',
      'Photograph exposed ports',
      'Audit surveillance coverage',
      'Check environmental controls',
      'Generate physical security report',
    ],
    xp: 220,
  },
  {
    id: 'social-engineering',
    title: 'Social Engineering Defense',
    description: 'Learn to identify and defend against social engineering attacks related to physical and network access.',
    difficulty: 'advanced',
    duration: '25 min',
    icon: <Target size={24} color={Colors.warning} />,
    steps: [
      'Identify tailgating risks',
      'Review phishing indicators',
      'Test credential exposure',
      'Analyze pretexting scenarios',
      'Check USB drop vulnerabilities',
      'Verify visitor management',
      'Assess WiFi evil twin awareness',
      'Run awareness quiz',
      'Generate training scorecard',
    ],
    xp: 300,
  },
];

const difficultyColors: Record<string, string> = {
  beginner: Colors.success,
  intermediate: Colors.accent,
  advanced: Colors.danger,
};

export default function TrainingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [sessionActive, setSessionActive] = useState(false);
  const [completedModules] = useState<string[]>(['wifi-recon']);

  const progressPulse = useSharedValue(0.6);

  useEffect(() => {
    if (sessionActive) {
      progressPulse.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 800 }),
          withTiming(0.6, { duration: 800 }),
        ),
        -1,
      );
    }
  }, [sessionActive]);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: sessionActive ? progressPulse.value : 1,
  }));

  const mod = modules.find(m => m.id === selectedModule);

  const totalXP = completedModules.reduce((sum, id) => {
    const m = modules.find(mod => mod.id === id);
    return sum + (m?.xp || 0);
  }, 0);

  const handleStartSession = () => {
    setActiveStep(0);
    setSessionActive(true);
  };

  const handleNextStep = () => {
    if (mod && activeStep < mod.steps.length - 1) {
      setActiveStep(prev => prev + 1);
    } else {
      setSessionActive(false);
      setSelectedModule(null);
    }
  };

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header
        title="TRAINING OPS"
        leftElement={
          <Pressable onPress={() => {
            if (sessionActive) {
              setSessionActive(false);
            } else if (selectedModule) {
              setSelectedModule(null);
            } else {
              router.back();
            }
          }}>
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
        {/* Stats */}
        {!selectedModule && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <Card style={styles.statsCard}>
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Animated.Text style={styles.statValue}>{totalXP}</Animated.Text>
                  <Animated.Text style={styles.statLabel}>TOTAL XP</Animated.Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Animated.Text style={styles.statValue}>{completedModules.length}</Animated.Text>
                  <Animated.Text style={styles.statLabel}>COMPLETED</Animated.Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Animated.Text style={styles.statValue}>{modules.length}</Animated.Text>
                  <Animated.Text style={styles.statLabel}>MODULES</Animated.Text>
                </View>
              </View>
              {/* XP progress bar */}
              <View style={styles.xpBar}>
                <View
                  style={[
                    styles.xpBarFill,
                    { width: `${Math.min(100, (totalXP / 1480) * 100)}%` },
                  ]}
                />
              </View>
              <Animated.Text style={styles.xpText}>
                {totalXP} / 1,480 XP TO MASTER
              </Animated.Text>
            </Card>
          </Animated.View>
        )}

        {/* Module list */}
        {!selectedModule && (
          <>
            <GlowText text="TRAINING MODULES" style={styles.sectionLabel} glowColor={Colors.primary} />
            {modules.map((mod, i) => {
              const isComplete = completedModules.includes(mod.id);
              return (
                <Animated.View key={mod.id} entering={FadeInRight.delay(i * 70).duration(300)}>
                  <Pressable
                    onPress={() => setSelectedModule(mod.id)}
                    style={[styles.moduleCard, isComplete && styles.moduleComplete]}
                  >
                    <View style={styles.moduleIcon}>
                      {mod.icon}
                    </View>
                    <View style={styles.moduleInfo}>
                      <View style={styles.moduleTitleRow}>
                        <Animated.Text style={styles.moduleTitle}>
                          {mod.title}
                        </Animated.Text>
                        {isComplete && <Check size={14} color={Colors.success} />}
                      </View>
                      <Animated.Text style={styles.moduleDesc} numberOfLines={2}>
                        {mod.description}
                      </Animated.Text>
                      <View style={styles.moduleMeta}>
                        <Badge label={mod.difficulty.toUpperCase()} riskLevel={
                          mod.difficulty === 'beginner' ? 'low' : mod.difficulty === 'intermediate' ? 'medium' : 'high'
                        } />
                        <Animated.Text style={styles.moduleDuration}>{mod.duration}</Animated.Text>
                        <Animated.Text style={styles.moduleXP}>{mod.xp} XP</Animated.Text>
                      </View>
                    </View>
                  </Pressable>
                </Animated.View>
              );
            })}
          </>
        )}

        {/* Module detail */}
        {selectedModule && mod && !sessionActive && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <Card style={styles.detailCard}>
              <View style={styles.detailHeader}>
                {mod.icon}
                <View style={{ flex: 1 }}>
                  <Animated.Text style={styles.detailTitle}>{mod.title}</Animated.Text>
                  <Animated.Text style={styles.detailDesc}>{mod.description}</Animated.Text>
                </View>
              </View>
              <View style={styles.detailMeta}>
                <Badge label={mod.difficulty.toUpperCase()} riskLevel={
                  mod.difficulty === 'beginner' ? 'low' : mod.difficulty === 'intermediate' ? 'medium' : 'high'
                } />
                <Animated.Text style={styles.moduleDuration}>{mod.duration}</Animated.Text>
                <Animated.Text style={styles.moduleXP}>{mod.xp} XP</Animated.Text>
              </View>
            </Card>

            <GlowText text="TRAINING STEPS" style={styles.sectionLabel} glowColor={Colors.primary} />
            {mod.steps.map((step, i) => (
              <Animated.View
                key={i}
                entering={FadeInRight.delay(i * 60).duration(300)}
                style={styles.stepPreview}
              >
                <View style={styles.stepNum}>
                  <Animated.Text style={styles.stepNumText}>{String(i + 1).padStart(2, '0')}</Animated.Text>
                </View>
                <Animated.Text style={styles.stepText}>{step}</Animated.Text>
              </Animated.View>
            ))}

            <Button
              title="BEGIN TRAINING"
              variant="primary"
              icon={<Crosshair size={16} color={Colors.background} />}
              onPress={handleStartSession}
              style={{ marginTop: Spacing.xl }}
            />
          </Animated.View>
        )}

        {/* Active training session */}
        {selectedModule && mod && sessionActive && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            {/* Progress */}
            <Card style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <Animated.Text style={styles.progressTitle}>IN PROGRESS</Animated.Text>
                <Animated.Text style={styles.progressCount}>
                  {activeStep + 1} / {mod.steps.length}
                </Animated.Text>
              </View>
              <View style={styles.progressBar}>
                <Animated.View
                  style={[
                    styles.progressFill,
                    pulseStyle,
                    { width: `${((activeStep + 1) / mod.steps.length) * 100}%` },
                  ]}
                />
              </View>
            </Card>

            {/* Steps */}
            {mod.steps.map((step, i) => {
              const isDone = i < activeStep;
              const isCurrent = i === activeStep;
              return (
                <Animated.View
                  key={i}
                  entering={FadeInRight.delay(i * 50).duration(250)}
                  style={[
                    styles.sessionStep,
                    isCurrent && styles.sessionStepActive,
                    isDone && styles.sessionStepDone,
                  ]}
                >
                  <View style={[
                    styles.sessionStepDot,
                    isDone && { backgroundColor: Colors.success, borderColor: Colors.success },
                    isCurrent && { borderColor: Colors.primary, backgroundColor: Colors.primary + '30' },
                  ]}>
                    {isDone && <Check size={10} color={Colors.background} />}
                    {isCurrent && <View style={styles.currentDotInner} />}
                  </View>
                  <Animated.Text style={[
                    styles.sessionStepText,
                    isDone && { color: Colors.success },
                    isCurrent && { color: Colors.primary },
                  ]}>
                    {step}
                  </Animated.Text>
                  {isDone && (
                    <Animated.Text style={styles.checkMark}>
                      <Check size={12} color={Colors.success} />
                    </Animated.Text>
                  )}
                </Animated.View>
              );
            })}

            <Button
              title={activeStep < mod.steps.length - 1 ? 'COMPLETE STEP' : 'FINISH MODULE'}
              variant="primary"
              icon={<Check size={16} color={Colors.background} />}
              onPress={handleNextStep}
              style={{ marginTop: Spacing.lg }}
            />

            {activeStep < mod.steps.length - 1 && (
              <Button
                title="ABORT TRAINING"
                variant="outline"
                onPress={() => {
                  setSessionActive(false);
                  setSelectedModule(null);
                }}
                style={{ marginTop: Spacing.sm }}
              />
            )}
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
  statsCard: {
    paddingVertical: Spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSizes.xxl,
    fontFamily: Fonts.mono,
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
    height: '80%',
    alignSelf: 'center',
  },
  xpBar: {
    height: 4,
    backgroundColor: Colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  xpText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  moduleCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  moduleComplete: {
    borderColor: Colors.success + '40',
  },
  moduleIcon: {
    width: 48,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  moduleInfo: {
    flex: 1,
  },
  moduleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  moduleTitle: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  moduleDesc: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 4,
    lineHeight: 16,
  },
  moduleMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  moduleDuration: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
  },
  moduleXP: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    letterSpacing: 1,
  },
  detailCard: {
    paddingVertical: Spacing.lg,
  },
  detailHeader: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
  detailTitle: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  detailDesc: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
    lineHeight: 18,
  },
  detailMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  stepPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border + '30',
  },
  stepNum: {
    width: 28,
    height: 28,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  stepText: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    flex: 1,
  },
  progressCard: {
    paddingVertical: Spacing.md,
    marginBottom: Spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  progressTitle: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    letterSpacing: 2,
  },
  progressCount: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.background,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  sessionStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderLeftWidth: 2,
    borderLeftColor: Colors.border + '40',
    marginLeft: Spacing.sm,
  },
  sessionStepActive: {
    borderLeftColor: Colors.primary,
    backgroundColor: Colors.primary + '08',
  },
  sessionStepDone: {
    borderLeftColor: Colors.success,
  },
  sessionStepDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  sessionStepText: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    flex: 1,
  },
  checkMark: {
    marginLeft: 'auto',
  },
});
