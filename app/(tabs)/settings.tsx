import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Switch,
  Pressable,
  Linking,
} from 'react-native';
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
import { Config } from '../../src/constants/config';
import { useAppSelector, useAppDispatch } from '../../src/store/hooks';
import {
  setScanInterval,
  setRenderQuality,
  setMlEnabled,
  setGeofencingEnabled,
  setHapticsEnabled,
  setWatermarkEnabled,
  setAutoRedact,
  setConsentGiven,
  setAssessorName,
  setAssessorOrg,
  resetSettings,
  setAirplaneMode,
  setDataRetentionDays,
  setAutoRedactFaces,
  setAutoRedactScreens,
  setRequireAuthProof,
  setExportEncrypted,
  setBleScanning,
  setPhysicalVulnDetection,
  setAuditTrailEnabled,
} from '../../src/store/slices/settingsSlice';
import {
  Header,
  Card,
  Button,
  GlowText,
  AuthorButtons,
  ScanlineEffect,
} from '../../src/components/ui';
import {
  Settings as SettingsIcon,
  ShieldCheck,
  Scan as ScanIcon,
  Camera,
  ChevronRight,
  Warning,
  Info,
  Github,
  Portfolio,
} from '../../src/assets/svg/icons';
import { ArSecLogo } from '../../src/assets/svg/logos/ArSecLogo';

interface SettingRowProps {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (val: boolean) => void;
  index: number;
}

function SettingToggle({ label, description, value, onValueChange, index }: SettingRowProps) {
  return (
    <Animated.View
      entering={FadeInRight.delay(index * 60).duration(300)}
      style={styles.settingRow}
    >
      <View style={styles.settingInfo}>
        <Animated.Text style={styles.settingLabel}>{label}</Animated.Text>
        {description && (
          <Animated.Text style={styles.settingDesc}>{description}</Animated.Text>
        )}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: Colors.border,
          true: Colors.primary + '60',
        }}
        thumbColor={value ? Colors.primary : Colors.textMuted}
      />
    </Animated.View>
  );
}

interface SettingSelectorProps {
  label: string;
  value: string;
  options: string[];
  onSelect: (val: string) => void;
  index: number;
}

function SettingSelector({ label, value, options, onSelect, index }: SettingSelectorProps) {
  return (
    <Animated.View
      entering={FadeInRight.delay(index * 60).duration(300)}
      style={styles.settingRow}
    >
      <Animated.Text style={styles.settingLabel}>{label}</Animated.Text>
      <View style={styles.selectorRow}>
        {options.map((opt) => (
          <Pressable
            key={opt}
            style={[
              styles.selectorOption,
              value === opt && styles.selectorOptionActive,
            ]}
            onPress={() => onSelect(opt)}
          >
            <Animated.Text
              style={[
                styles.selectorText,
                value === opt && styles.selectorTextActive,
              ]}
            >
              {opt}
            </Animated.Text>
          </Pressable>
        ))}
      </View>
    </Animated.View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const settings = useAppSelector((s) => s.settings);

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header title="CONFIGURATION" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 120 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Scan Settings */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <GlowText
            text="SCAN CONFIGURATION"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <Card style={styles.settingsCard}>
            <SettingSelector
              label="SCAN INTERVAL"
              value={`${settings.scanInterval / 1000}s`}
              options={['5s', '10s', '30s', '60s']}
              onSelect={(val) =>
                dispatch(setScanInterval(parseInt(val) * 1000))
              }
              index={0}
            />
            <SettingToggle
              label="ML THREAT DETECTION"
              description="TensorFlow.js anomaly detection"
              value={settings.mlEnabled}
              onValueChange={(val) => dispatch(setMlEnabled(val))}
              index={1}
            />
            <SettingToggle
              label="GEOFENCING"
              description="Location-based scan boundaries"
              value={settings.geofencingEnabled}
              onValueChange={(val) => dispatch(setGeofencingEnabled(val))}
              index={2}
            />
          </Card>
        </Animated.View>

        {/* AR Settings */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <GlowText
            text="AR RENDERING"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <Card style={styles.settingsCard}>
            <SettingSelector
              label="RENDER QUALITY"
              value={settings.arRenderQuality}
              options={['low', 'medium', 'high']}
              onSelect={(val) => dispatch(setRenderQuality(val as any))}
              index={3}
            />
            <SettingToggle
              label="HAPTIC FEEDBACK"
              description="Vibration on threat detection"
              value={settings.hapticFeedback}
              onValueChange={(val) => dispatch(setHapticsEnabled(val))}
              index={4}
            />
          </Card>
        </Animated.View>

        {/* Report Settings */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <GlowText
            text="REPORT & PRIVACY"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <Card style={styles.settingsCard}>
            <SettingToggle
              label="WATERMARK REPORTS"
              description="Add confidentiality watermark"
              value={settings.showWatermark}
              onValueChange={(val) => dispatch(setWatermarkEnabled(val))}
              index={5}
            />
            <SettingToggle
              label="AUTO-REDACT MACs"
              description="Anonymize MAC addresses in reports"
              value={settings.autoRedact}
              onValueChange={(val) => dispatch(setAutoRedact(val))}
              index={6}
            />
            <SettingToggle
              label="AUTO-REDACT FACES"
              description="Blur faces in AR captures"
              value={settings.autoRedactFaces}
              onValueChange={(val) => dispatch(setAutoRedactFaces(val))}
              index={7}
            />
            <SettingToggle
              label="AUTO-REDACT SCREENS"
              description="Blur visible screens in captures"
              value={settings.autoRedactScreens}
              onValueChange={(val) => dispatch(setAutoRedactScreens(val))}
              index={8}
            />
            <SettingToggle
              label="DATA CONSENT"
              description="Local processing only, no cloud"
              value={settings.consentAccepted}
              onValueChange={() => dispatch(setConsentGiven())}
              index={9}
            />
          </Card>
        </Animated.View>

        {/* Security & Export */}
        <Animated.View entering={FadeInDown.delay(350).duration(400)}>
          <GlowText
            text="SECURITY & EXPORT"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <Card style={styles.settingsCard}>
            <SettingToggle
              label="AIRPLANE MODE"
              description="Disable all wireless during assessment"
              value={settings.airplaneMode}
              onValueChange={(val) => dispatch(setAirplaneMode(val))}
              index={10}
            />
            <SettingToggle
              label="REQUIRE AUTH PROOF"
              description="Mandate authorization before scanning"
              value={settings.requireAuthProof}
              onValueChange={(val) => dispatch(setRequireAuthProof(val))}
              index={11}
            />
            <SettingToggle
              label="ENCRYPT EXPORTS"
              description="AES-256 encryption on all exported files"
              value={settings.exportEncrypted}
              onValueChange={(val) => dispatch(setExportEncrypted(val))}
              index={12}
            />
            <SettingToggle
              label="AUDIT TRAIL"
              description="Log all actions for compliance review"
              value={settings.auditTrailEnabled}
              onValueChange={(val) => dispatch(setAuditTrailEnabled(val))}
              index={13}
            />
            <SettingSelector
              label="DATA RETENTION"
              value={`${settings.dataRetentionDays}d`}
              options={['30d', '60d', '90d', '180d']}
              onSelect={(val) =>
                dispatch(setDataRetentionDays(parseInt(val)))
              }
              index={14}
            />
          </Card>
        </Animated.View>

        {/* Detection Modules */}
        <Animated.View entering={FadeInDown.delay(380).duration(400)}>
          <GlowText
            text="DETECTION MODULES"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <Card style={styles.settingsCard}>
            <SettingToggle
              label="BLE SCANNING"
              description="Bluetooth Low Energy device detection"
              value={settings.bleScanning}
              onValueChange={(val) => dispatch(setBleScanning(val))}
              index={15}
            />
            <SettingToggle
              label="PHYSICAL VULN SCAN"
              description="Camera-based physical security detection"
              value={settings.physicalVulnDetection}
              onValueChange={(val) => dispatch(setPhysicalVulnDetection(val))}
              index={16}
            />
          </Card>
        </Animated.View>

        {/* Reset */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <Button
            title="RESET TO DEFAULTS"
            variant="danger"
            onPress={() => dispatch(resetSettings())}
            style={styles.resetButton}
          />
        </Animated.View>

        {/* About */}
        <Animated.View entering={FadeInDown.delay(500).duration(400)}>
          <GlowText
            text="ABOUT"
            style={styles.sectionLabel}
            glowColor={Colors.primary}
          />
          <Card style={styles.aboutCard}>
            <View style={styles.aboutHeader}>
              <ArSecLogo width={40} height={40} />
              <View style={styles.aboutInfo}>
                <Animated.Text style={styles.aboutTitle}>
                  AR-SEC
                </Animated.Text>
                <Animated.Text style={styles.aboutVersion}>
                  v{Config.VERSION} // Augmented Reality Security Toolkit
                </Animated.Text>
              </View>
            </View>
            <View style={styles.aboutDivider} />
            <AuthorButtons />
            <View style={styles.aboutDivider} />
            <Animated.Text style={styles.aboutFooter}>
              Built for security professionals{'\n'}
              All processing happens locally on-device
            </Animated.Text>
          </Card>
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
  // Settings card
  settingsCard: {
    paddingVertical: Spacing.xs,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border + '40',
  },
  settingInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  settingLabel: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  settingDesc: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
  },
  // Selector
  selectorRow: {
    flexDirection: 'row',
    gap: 4,
  },
  selectorOption: {
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  selectorOptionActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '15',
  },
  selectorText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  selectorTextActive: {
    color: Colors.primary,
  },
  // Reset
  resetButton: {
    marginTop: Spacing.lg,
  },
  // About
  aboutCard: {
    paddingVertical: Spacing.lg,
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  aboutInfo: {
    flex: 1,
  },
  aboutTitle: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.heading,
    color: Colors.primary,
    letterSpacing: 3,
  },
  aboutVersion: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
  },
  aboutDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  aboutFooter: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
});
