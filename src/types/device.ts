import { DeviceType, RiskLevel, EncryptionType } from '../constants/security';

export interface DetectedDevice {
  id: string;
  type: DeviceType;
  name: string;
  manufacturer: string;
  ipAddress?: string;
  macAddress?: string;
  hostname?: string;
  riskScore: number;
  riskLevel: RiskLevel;
  openPorts: PortInfo[];
  services: string[];
  cveIds: string[];
  firmwareVersion?: string;
  lastSeen: number;
  position?: ARPosition;
  confidence: number;
}

export interface PortInfo {
  port: number;
  protocol: 'tcp' | 'udp';
  service: string;
  state: 'open' | 'closed' | 'filtered';
  version?: string;
}

export interface ARPosition {
  x: number;
  y: number;
  z: number;
  rotation?: [number, number, number];
}

export interface DeviceFingerprint {
  ouiPrefix: string;
  manufacturer: string;
  commonModels: string[];
  defaultType: DeviceType;
}
