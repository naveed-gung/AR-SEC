import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DetectedDevice, ARPosition } from '../../types/device';
import { ARAnchor, ARMode } from '../../types/ar';

interface ARSliceState {
  isActive: boolean;
  mode: ARMode | null;
  isTracking: boolean;
  trackingQuality: 'none' | 'limited' | 'normal';
  detectedDevices: DetectedDevice[];
  anchors: ARAnchor[];
  scanStatus: 'idle' | 'scanning' | 'paused' | 'completed';
  frameCount: number;
  lastFrameTimestamp: number;
  selectedDeviceId: string | null;
}

const initialState: ARSliceState = {
  isActive: false,
  mode: null,
  isTracking: false,
  trackingQuality: 'none',
  detectedDevices: [],
  anchors: [],
  scanStatus: 'idle',
  frameCount: 0,
  lastFrameTimestamp: 0,
  selectedDeviceId: null,
};

const arSlice = createSlice({
  name: 'ar',
  initialState,
  reducers: {
    startARSession(state, action: PayloadAction<ARMode>) {
      state.isActive = true;
      state.mode = action.payload;
      state.scanStatus = 'scanning';
      state.frameCount = 0;
    },
    stopARSession(state) {
      state.isActive = false;
      state.mode = null;
      state.isTracking = false;
      state.scanStatus = 'idle';
    },
    updateTrackingState(state, action: PayloadAction<{ isTracking: boolean; quality: 'none' | 'limited' | 'normal' }>) {
      state.isTracking = action.payload.isTracking;
      state.trackingQuality = action.payload.quality;
    },
    addDetectedDevice(state, action: PayloadAction<DetectedDevice>) {
      const existingIndex = state.detectedDevices.findIndex(d => d.id === action.payload.id);
      if (existingIndex >= 0) {
        state.detectedDevices[existingIndex] = action.payload;
      } else {
        state.detectedDevices.push(action.payload);
      }
    },
    removeDetectedDevice(state, action: PayloadAction<string>) {
      state.detectedDevices = state.detectedDevices.filter(d => d.id !== action.payload);
    },
    addAnchor(state, action: PayloadAction<ARAnchor>) {
      state.anchors.push(action.payload);
    },
    removeAnchor(state, action: PayloadAction<string>) {
      state.anchors = state.anchors.filter(a => a.id !== action.payload);
    },
    updateFrame(state) {
      state.frameCount += 1;
      state.lastFrameTimestamp = Date.now();
    },
    selectDevice(state, action: PayloadAction<string | null>) {
      state.selectedDeviceId = action.payload;
    },
    pauseScan(state) {
      state.scanStatus = 'paused';
    },
    resumeScan(state) {
      state.scanStatus = 'scanning';
    },
    completeScan(state) {
      state.scanStatus = 'completed';
    },
    clearSession(state) {
      return initialState;
    },
  },
});

export const {
  startARSession,
  stopARSession,
  updateTrackingState,
  addDetectedDevice,
  removeDetectedDevice,
  addAnchor,
  removeAnchor,
  updateFrame,
  selectDevice,
  pauseScan,
  resumeScan,
  completeScan,
  clearSession,
} = arSlice.actions;

// Aliases used by AR screens
export const startSession = startARSession;
export const stopSession = stopARSession;

export default arSlice.reducer;
