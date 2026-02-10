import { EncryptionType, RiskLevel } from '../constants/security';

export interface WifiNetwork {
  ssid: string;
  bssid: string;
  signalStrength: number; // dBm
  /** Alias for signalStrength */
  signal?: number;
  signalLevel: 'strong' | 'medium' | 'weak';
  frequency: number; // MHz
  channel: number;
  encryption: EncryptionType;
  /** Alias for encryption */
  security?: EncryptionType;
  isHidden: boolean;
  isAuthorized: boolean;
  isRogueAP: boolean;
  firstSeen: number;
  lastSeen: number;
}

export interface BleDevice {
  id: string;
  name: string | null;
  rssi: number;
  serviceUUIDs: string[];
  manufacturerData?: string;
  isConnectable: boolean;
  lastSeen: number;
}

export interface NetworkTopology {
  devices: NetworkNode[];
  connections: NetworkConnection[];
  timestamp: number;
}

export interface NetworkNode {
  id: string;
  deviceId: string;
  label: string;
  type: 'router' | 'switch' | 'endpoint' | 'server' | 'unknown';
  position: { x: number; y: number; z: number };
  riskLevel: RiskLevel;
}

export interface NetworkConnection {
  id: string;
  sourceId: string;
  targetId: string;
  isEncrypted: boolean;
  bandwidth: number; // Mbps
  protocol: string;
  isActive: boolean;
}

export interface SignalSample {
  position: { x: number; y: number; z: number };
  strength: number; // dBm
  ssid: string;
  timestamp: number;
}

export interface SignalHeatmapData {
  samples: SignalSample[];
  bounds: {
    min: { x: number; y: number; z: number };
    max: { x: number; y: number; z: number };
  };
  resolution: number;
}
