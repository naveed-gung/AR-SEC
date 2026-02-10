import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SettingsSliceState {
  scanInterval: number;
  arRenderQuality: 'low' | 'medium' | 'high';
  mlEnabled: boolean;
  geofencingEnabled: boolean;
  hapticFeedback: boolean;
  showWatermark: boolean;
  autoRedact: boolean;
  darkMode: boolean; // always true for this app, but included for completeness
  consentAccepted: boolean;
  ethicalGuidelinesAccepted: boolean;
  assessorName: string;
  organizationName: string;
  // ── SRS Gap Fill — additional settings ──
  airplaneMode: boolean;
  dataRetentionDays: number;
  autoRedactFaces: boolean;
  autoRedactScreens: boolean;
  requireAuthProof: boolean;
  exportEncrypted: boolean;
  bleScanning: boolean;
  physicalVulnDetection: boolean;
  auditTrailEnabled: boolean;
}

const initialState: SettingsSliceState = {
  scanInterval: 30000,
  arRenderQuality: 'medium',
  mlEnabled: true,
  geofencingEnabled: true,
  hapticFeedback: true,
  showWatermark: true,
  autoRedact: true,
  darkMode: true,
  consentAccepted: false,
  ethicalGuidelinesAccepted: false,
  assessorName: '',
  organizationName: '',
  airplaneMode: false,
  dataRetentionDays: 90,
  autoRedactFaces: true,
  autoRedactScreens: true,
  requireAuthProof: true,
  exportEncrypted: true,
  bleScanning: true,
  physicalVulnDetection: true,
  auditTrailEnabled: true,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setScanInterval(state, action: PayloadAction<number>) {
      state.scanInterval = action.payload;
    },
    setRenderQuality(state, action: PayloadAction<'low' | 'medium' | 'high'>) {
      state.arRenderQuality = action.payload;
    },
    setMlEnabled(state, action: PayloadAction<boolean>) {
      state.mlEnabled = action.payload;
    },
    setGeofencingEnabled(state, action: PayloadAction<boolean>) {
      state.geofencingEnabled = action.payload;
    },
    setHapticFeedback(state, action: PayloadAction<boolean>) {
      state.hapticFeedback = action.payload;
    },
    setShowWatermark(state, action: PayloadAction<boolean>) {
      state.showWatermark = action.payload;
    },
    setAutoRedact(state, action: PayloadAction<boolean>) {
      state.autoRedact = action.payload;
    },
    acceptConsent(state) {
      state.consentAccepted = true;
    },
    acceptEthicalGuidelines(state) {
      state.ethicalGuidelinesAccepted = true;
    },
    setAssessorName(state, action: PayloadAction<string>) {
      state.assessorName = action.payload;
    },
    setOrganizationName(state, action: PayloadAction<string>) {
      state.organizationName = action.payload;
    },
    resetSettings(state) {
      return { ...initialState, consentAccepted: state.consentAccepted };
    },
    setAirplaneMode(state, action: PayloadAction<boolean>) {
      state.airplaneMode = action.payload;
    },
    setDataRetentionDays(state, action: PayloadAction<number>) {
      state.dataRetentionDays = action.payload;
    },
    setAutoRedactFaces(state, action: PayloadAction<boolean>) {
      state.autoRedactFaces = action.payload;
    },
    setAutoRedactScreens(state, action: PayloadAction<boolean>) {
      state.autoRedactScreens = action.payload;
    },
    setRequireAuthProof(state, action: PayloadAction<boolean>) {
      state.requireAuthProof = action.payload;
    },
    setExportEncrypted(state, action: PayloadAction<boolean>) {
      state.exportEncrypted = action.payload;
    },
    setBleScanning(state, action: PayloadAction<boolean>) {
      state.bleScanning = action.payload;
    },
    setPhysicalVulnDetection(state, action: PayloadAction<boolean>) {
      state.physicalVulnDetection = action.payload;
    },
    setAuditTrailEnabled(state, action: PayloadAction<boolean>) {
      state.auditTrailEnabled = action.payload;
    },
  },
});

export const {
  setScanInterval,
  setRenderQuality,
  setMlEnabled,
  setGeofencingEnabled,
  setHapticFeedback,
  setShowWatermark,
  setAutoRedact,
  acceptConsent,
  acceptEthicalGuidelines,
  setAssessorName,
  setOrganizationName,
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
} = settingsSlice.actions;

// Aliases used by settings screen
export const setHapticsEnabled = setHapticFeedback;
export const setWatermarkEnabled = setShowWatermark;
export const setConsentGiven = acceptConsent;
export const setAssessorOrg = setOrganizationName;

// Re-export state type
export type { SettingsSliceState };

export default settingsSlice.reducer;
