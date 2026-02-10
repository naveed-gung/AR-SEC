/**
 * Security-related constants
 */

export enum RiskLevel {
  CRITICAL = 'critical',
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
  INFO = 'info',
  SECURE = 'secure',
}

export const RiskColors: Record<RiskLevel, string> = {
  [RiskLevel.CRITICAL]: '#ff4136',
  [RiskLevel.HIGH]: '#ff6b63',
  [RiskLevel.MEDIUM]: '#ff8c00',
  [RiskLevel.LOW]: '#f5a623',
  [RiskLevel.INFO]: '#7fdbca',
  [RiskLevel.SECURE]: '#2ecc40',
};

export const RiskThresholds = {
  critical: 90,
  high: 70,
  medium: 50,
  low: 30,
  info: 10,
} as const;

export enum EncryptionType {
  WPA3 = 'WPA3',
  WPA2 = 'WPA2',
  WPA = 'WPA',
  WEP = 'WEP',
  OPEN = 'OPEN',
  UNKNOWN = 'UNKNOWN',
}

export const EncryptionColors: Record<EncryptionType, string> = {
  [EncryptionType.WPA3]: '#2ecc40',
  [EncryptionType.WPA2]: '#2ecc40',
  [EncryptionType.WPA]: '#f5a623',
  [EncryptionType.WEP]: '#ff8c00',
  [EncryptionType.OPEN]: '#ff4136',
  [EncryptionType.UNKNOWN]: '#6b7a5a',
};

export enum DeviceType {
  ROUTER = 'router',
  SERVER = 'server',
  SWITCH = 'switch',
  ACCESS_POINT = 'access_point',
  IOT_DEVICE = 'iot_device',
  CAMERA = 'camera',
  PRINTER = 'printer',
  WORKSTATION = 'workstation',
  MOBILE = 'mobile',
  UNKNOWN = 'unknown',
}

export const DeviceTypeLabels: Record<DeviceType, string> = {
  [DeviceType.ROUTER]: 'Router',
  [DeviceType.SERVER]: 'Server',
  [DeviceType.SWITCH]: 'Switch',
  [DeviceType.ACCESS_POINT]: 'Access Point',
  [DeviceType.IOT_DEVICE]: 'IoT Device',
  [DeviceType.CAMERA]: 'IP Camera',
  [DeviceType.PRINTER]: 'Printer',
  [DeviceType.WORKSTATION]: 'Workstation',
  [DeviceType.MOBILE]: 'Mobile Device',
  [DeviceType.UNKNOWN]: 'Unknown Device',
};

export const SCAN_INTERVAL_MS = 30_000; // 30 seconds
export const ML_FRAME_RATE = 1; // 1 FPS for ML inference
export const ML_CONFIDENCE_THRESHOLD = 0.7;
export const ML_AUTO_ANCHOR_THRESHOLD = 0.9;
export const MAX_RISK_SCORE = 100;
export const REPORT_AUTO_SAVE_INTERVAL = 300_000; // 5 minutes
