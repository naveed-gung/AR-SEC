import { ComplianceFramework } from '../constants/compliance';
import { RiskLevel } from '../constants/security';
import { DetectedDevice } from './device';
import { WifiNetwork } from './network';

export type ReportType = 'executive' | 'technical' | 'compliance' | 'remediation' | 'training';

export interface SecurityReport {
  id: string;
  title: string;
  type: ReportType;
  framework?: ComplianceFramework;
  createdAt: number;
  updatedAt: number;
  status: 'draft' | 'complete' | 'exported';
  summary: ReportSummary;
  findings: SecurityFinding[];
  devices: DetectedDevice[];
  networks: WifiNetwork[];
  metadata: ReportMetadata;
  /** Confidentiality watermark flag */
  watermark?: boolean;
}

export interface ReportSummary {
  overallRiskScore: number;
  overallRiskLevel: RiskLevel;
  totalFindings: number;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  infoCount: number;
  devicesScanned: number;
  networksAnalyzed: number;
  complianceScore?: number;
}

export interface SecurityFinding {
  id: string;
  title: string;
  description: string;
  riskLevel: RiskLevel;
  /** Alias for riskLevel — used by some services */
  severity?: RiskLevel;
  category: string;
  deviceId?: string;
  networkId?: string;
  cveId?: string;
  /** Compliance framework reference */
  complianceRef?: string;
  remediation: string;
  evidence?: FindingEvidence;
  timestamp: number;
  isResolved: boolean;
}

export interface FindingEvidence {
  screenshotUri?: string;
  voiceNoteUri?: string;
  textNote?: string;
  arPositionData?: string;
}

export interface ReportMetadata {
  assessorName: string;
  organizationName: string;
  locationDescription: string;
  authorizationRef: string;
  duration: number; // milliseconds
  gpsCoordinates?: { latitude: number; longitude: number };
  signature?: string; // cryptographic signature
}

export type ExportFormat = 'pdf' | 'json' | 'csv' | 'png';
