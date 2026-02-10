import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  FadeIn,
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Fonts, FontSizes, Spacing, BorderRadius } from '../src/constants/theme';
import { Config } from '../src/constants/config';
import { useAppDispatch } from '../src/store/hooks';
import { acceptConsent, acceptEthicalGuidelines } from '../src/store/slices/settingsSlice';
import { ArSecLogo } from '../src/assets/svg/logos/ArSecLogo';
import { GlowText, Button, ScanlineEffect } from '../src/components/ui';
import { ShieldCheck, Warning, Lock } from '../src/assets/svg/icons';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function ConsentScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const [agreed, setAgreed] = useState({ terms: false, ethics: false, authorization: false });
  const allAgreed = agreed.terms && agreed.ethics && agreed.authorization;

  const borderPulse = useSharedValue(0.3);

  React.useEffect(() => {
    borderPulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.3, { duration: 1500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, []);

  const borderStyle = useAnimatedStyle(() => ({
    borderColor: `rgba(212, 164, 38, ${borderPulse.value * 0.5})`,
  }));

  const handleAccept = () => {
    dispatch(acceptConsent());
    dispatch(acceptEthicalGuidelines());
    router.replace('/');
  };

  const CheckBox = ({
    checked,
    onPress,
    label,
    description,
    delay,
  }: {
    checked: boolean;
    onPress: () => void;
    label: string;
    description: string;
    delay: number;
  }) => (
    <Animated.View entering={FadeInDown.delay(delay).duration(400)}>
      <Pressable onPress={onPress} style={styles.checkboxRow}>
        <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
          {checked && <ShieldCheck size={14} color={Colors.background} />}
        </View>
        <View style={styles.checkboxContent}>
          <Animated.Text style={styles.checkboxLabel}>{label}</Animated.Text>
          <Animated.Text style={styles.checkboxDesc}>{description}</Animated.Text>
        </View>
      </Pressable>
    </Animated.View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.lg }]}>
      <ScanlineEffect />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
          <ArSecLogo size={48} />
          <GlowText
            text="SECURITY DISCLAIMER"
            style={styles.title}
            glowColor={Colors.warning}
          />
        </Animated.View>

        {/* Warning Banner */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <Animated.View style={[styles.warningBanner, borderStyle]}>
            <Warning size={20} color={Colors.warning} />
            <Animated.Text style={styles.warningText}>
              AR-SEC is a security assessment tool. Unauthorized use against
              networks or systems you do not own or have explicit written
              permission to test is illegal and unethical.
            </Animated.Text>
          </Animated.View>
        </Animated.View>

        {/* Terms Sections */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)} style={styles.section}>
          <GlowText text="TERMS OF USE" style={styles.sectionTitle} glowColor={Colors.primary} />
          <View style={styles.termsList}>
            <TermItem icon="lock" text="All data processing occurs locally on your device." />
            <TermItem icon="lock" text="No camera data or scan results are transmitted externally." />
            <TermItem icon="warning" text="A visible 'SECURITY ASSESSMENT MODE' watermark is displayed during all AR sessions." />
            <TermItem icon="warning" text="Geofencing may restrict functionality in sensitive locations." />
            <TermItem icon="lock" text="Scan rate limiting prevents network abuse." />
            <TermItem icon="lock" text="All generated reports are cryptographically signed." />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).duration(400)} style={styles.section}>
          <GlowText text="ETHICAL GUIDELINES" style={styles.sectionTitle} glowColor={Colors.primary} />
          <View style={styles.termsList}>
            <TermItem icon="warning" text="Only use AR-SEC on systems you own or have explicit authorization to assess." />
            <TermItem icon="warning" text="Respect privacy of individuals in the assessment area." />
            <TermItem icon="warning" text="Report findings responsibly and follow disclosure guidelines." />
            <TermItem icon="warning" text="Do not use this tool for malicious purposes." />
          </View>
        </Animated.View>

        {/* Checkboxes */}
        <View style={styles.checkboxes}>
          <CheckBox
            checked={agreed.terms}
            onPress={() => setAgreed((p) => ({ ...p, terms: !p.terms }))}
            label="I ACCEPT THE TERMS OF USE"
            description="I understand the tool's purpose and accept the usage terms."
            delay={500}
          />
          <CheckBox
            checked={agreed.ethics}
            onPress={() => setAgreed((p) => ({ ...p, ethics: !p.ethics }))}
            label="I AGREE TO ETHICAL GUIDELINES"
            description="I will conduct assessments ethically and responsibly."
            delay={600}
          />
          <CheckBox
            checked={agreed.authorization}
            onPress={() => setAgreed((p) => ({ ...p, authorization: !p.authorization }))}
            label="I HAVE PROPER AUTHORIZATION"
            description="I have written authorization for any assessed systems."
            delay={700}
          />
        </View>

        {/* Accept Button */}
        <Animated.View entering={FadeInDown.delay(800).duration(400)} style={styles.buttonContainer}>
          <Button
            title="INITIALIZE AR-SEC"
            onPress={handleAccept}
            disabled={!allAgreed}
            variant={allAgreed ? 'primary' : 'ghost'}
            style={styles.acceptButton}
          />
          <Animated.Text style={styles.versionText}>
            {Config.APP_NAME} v{Config.APP_VERSION} // {Config.APP_CODENAME}
          </Animated.Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function TermItem({ icon, text }: { icon: 'lock' | 'warning'; text: string }) {
  return (
    <View style={styles.termItem}>
      {icon === 'lock' ? (
        <Lock size={12} color={Colors.success} />
      ) : (
        <Warning size={12} color={Colors.warning} />
      )}
      <Animated.Text style={styles.termText}>{text}</Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl * 2,
  },
  header: {
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSizes.xl,
    fontFamily: Fonts.heading,
    color: Colors.warning,
    letterSpacing: 4,
    textAlign: 'center',
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255, 65, 54, 0.08)',
    borderWidth: 1,
    borderColor: Colors.warning,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
  },
  warningText: {
    flex: 1,
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.warning,
    lineHeight: 18,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontFamily: Fonts.heading,
    color: Colors.primary,
    letterSpacing: 3,
    marginBottom: Spacing.md,
  },
  termsList: {
    gap: Spacing.sm,
  },
  termItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    paddingLeft: Spacing.xs,
  },
  termText: {
    flex: 1,
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  checkboxes: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  checkboxContent: {
    flex: 1,
    gap: 4,
  },
  checkboxLabel: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.heading,
    color: Colors.text,
    letterSpacing: 2,
  },
  checkboxDesc: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  buttonContainer: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  acceptButton: {
    width: '100%',
  },
  versionText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 2,
  },
});
