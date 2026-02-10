import { DetectedDevice, ARPosition } from './device';

export type ARMode = 'device_scan' | 'network_viz' | 'signal_map' | 'guided_audit' | 'device-scan' | 'network-viz' | 'signal-map' | 'guided-audit';

export interface ARState {
  isActive: boolean;
  mode: ARMode | null;
  isTracking: boolean;
  trackingQuality: 'none' | 'limited' | 'normal';
  detectedDevices: DetectedDevice[];
  anchors: ARAnchor[];
  scanStatus: 'idle' | 'scanning' | 'paused' | 'completed';
  frameCount: number;
  lastFrameTimestamp: number;
}

export interface ARAnchor {
  id: string;
  deviceId: string;
  position: ARPosition;
  isVisible: boolean;
  createdAt: number;
  confidence: number;
}

export interface ARSceneConfig {
  mode: ARMode;
  showWatermark: boolean;
  showControls: boolean;
  maxDevices: number;
  mlEnabled: boolean;
  renderQuality: 'low' | 'medium' | 'high';
}

export interface AROverlayData {
  deviceMarkers: DeviceMarkerData[];
  networkLines: NetworkLineData[];
  signalField?: SignalFieldData;
}

export interface DeviceMarkerData {
  id: string;
  position: ARPosition;
  label: string;
  riskScore: number;
  riskColor: string;
  deviceType: string;
  isSelected: boolean;
}

export interface NetworkLineData {
  id: string;
  start: ARPosition;
  end: ARPosition;
  color: string;
  thickness: number;
  isAnimated: boolean;
  isEncrypted: boolean;
}

export interface SignalFieldData {
  vertices: Float32Array;
  colors: Float32Array;
  indices: Uint32Array;
}
