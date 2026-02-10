/**
 * Physical Vulnerability Detection Service
 *
 * SRS REQ-SEC-006: Use computer vision to identify physical security issues.
 * Provides the detection pipeline interface for:
 * - Exposed network ports visible in camera frame
 * - Unsecured/open server cabinet doors
 * - Cable management issues (tangled/unlabeled)
 * - Propped-open doors (access control bypass)
 * - Sensitive data visible on screens
 *
 * In production, uses ML Kit or custom TF.js models.
 * This scaffold provides the full typed interface with simulated results.
 */

export type PhysicalVulnType =
  | 'exposed_ports'
  | 'unsecured_rack'
  | 'cable_issues'
  | 'propped_door'
  | 'screen_visibility'
  | 'missing_lock'
  | 'no_cctv'
  | 'tailgating_risk';

export interface PhysicalVulnerability {
  id: string;
  type: PhysicalVulnType;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  location?: { x: number; y: number; width: number; height: number };
  remediation: string;
  complianceRef?: string;
  detectedAt: number;
  confidence: number;
  photoUri?: string;
}

export interface DetectionRule {
  type: PhysicalVulnType;
  name: string;
  description: string;
  enabled: boolean;
  minConfidence: number;
}

const DEFAULT_RULES: DetectionRule[] = [
  {
    type: 'exposed_ports',
    name: 'Exposed Network Ports',
    description: 'Detect network ports (RJ45, SFP) visible and unprotected in camera frame',
    enabled: true,
    minConfidence: 0.7,
  },
  {
    type: 'unsecured_rack',
    name: 'Unsecured Server Racks',
    description: 'Recognize open/unlocked server cabinet doors',
    enabled: true,
    minConfidence: 0.75,
  },
  {
    type: 'cable_issues',
    name: 'Cable Management Issues',
    description: 'Identify tangled, unlabeled, or poorly managed cables',
    enabled: true,
    minConfidence: 0.6,
  },
  {
    type: 'propped_door',
    name: 'Propped-Open Doors',
    description: 'Detect doors held open bypassing access control',
    enabled: true,
    minConfidence: 0.8,
  },
  {
    type: 'screen_visibility',
    name: 'Screen Data Exposure',
    description: 'Warn if sensitive data is visible on screens in frame',
    enabled: true,
    minConfidence: 0.65,
  },
  {
    type: 'missing_lock',
    name: 'Missing Physical Locks',
    description: 'Detect equipment without physical locks (Kensington, padlocks)',
    enabled: true,
    minConfidence: 0.7,
  },
  {
    type: 'no_cctv',
    name: 'CCTV Coverage Gap',
    description: 'Identify areas without visible surveillance cameras',
    enabled: false,
    minConfidence: 0.5,
  },
  {
    type: 'tailgating_risk',
    name: 'Tailgating Risk Zone',
    description: 'Entry points where tailgating is possible',
    enabled: true,
    minConfidence: 0.6,
  },
];

class PhysicalVulnDetectionService {
  private static instance: PhysicalVulnDetectionService;
  private rules: DetectionRule[] = [...DEFAULT_RULES];
  private isProcessing = false;
  private detectionHistory: PhysicalVulnerability[] = [];

  static getInstance(): PhysicalVulnDetectionService {
    if (!PhysicalVulnDetectionService.instance) {
      PhysicalVulnDetectionService.instance = new PhysicalVulnDetectionService();
    }
    return PhysicalVulnDetectionService.instance;
  }

  /** Get all detection rules */
  getRules(): DetectionRule[] {
    return [...this.rules];
  }

  /** Toggle a detection rule */
  setRuleEnabled(type: PhysicalVulnType, enabled: boolean): void {
    const rule = this.rules.find((r) => r.type === type);
    if (rule) rule.enabled = enabled;
  }

  /**
   * Analyze a camera frame for physical vulnerabilities.
   * In production, this processes the frame through ML models.
   * Returns detected vulnerabilities with bounding boxes.
   */
  async analyzeFrame(
    _frameBase64?: string
  ): Promise<PhysicalVulnerability[]> {
    if (this.isProcessing) return [];
    this.isProcessing = true;

    try {
      // In production:
      // const detections = await mlKitDetector.process(frameBase64);
      // return detections.filter(d => d.confidence >= rule.minConfidence);

      // Simulated: return random subset of possible detections
      const now = Date.now();
      const enabledRules = this.rules.filter((r) => r.enabled);
      const results: PhysicalVulnerability[] = [];

      for (const rule of enabledRules) {
        if (Math.random() < 0.3) {
          const vuln = this.createSimulatedDetection(rule, now);
          results.push(vuln);
          this.detectionHistory.push(vuln);
        }
      }

      return results;
    } finally {
      this.isProcessing = false;
    }
  }

  /** Get all vulnerabilities detected in this session */
  getHistory(): PhysicalVulnerability[] {
    return [...this.detectionHistory];
  }

  /** Clear detection history */
  clearHistory(): void {
    this.detectionHistory = [];
  }

  private createSimulatedDetection(
    rule: DetectionRule,
    timestamp: number
  ): PhysicalVulnerability {
    const severityMap: Record<PhysicalVulnType, PhysicalVulnerability['severity']> = {
      exposed_ports: 'high',
      unsecured_rack: 'critical',
      cable_issues: 'medium',
      propped_door: 'critical',
      screen_visibility: 'high',
      missing_lock: 'medium',
      no_cctv: 'medium',
      tailgating_risk: 'high',
    };

    const remediations: Record<PhysicalVulnType, string> = {
      exposed_ports: 'Install port blockers or blank panels on unused network ports.',
      unsecured_rack: 'Close and lock server cabinet immediately. Verify access control logs.',
      cable_issues: 'Label all cables per TIA-606 standard. Use cable management trays.',
      propped_door: 'Remove door prop. Verify door closer mechanism is operational.',
      screen_visibility: 'Apply privacy screen filters. Reposition monitors away from public areas.',
      missing_lock: 'Install Kensington locks on all portable equipment.',
      no_cctv: 'Install surveillance cameras to eliminate blind spots.',
      tailgating_risk: 'Install mantrap/airlock entry. Add anti-tailgating signage.',
    };

    const complianceRefs: Record<PhysicalVulnType, string> = {
      exposed_ports: 'NIST SP 800-53 PE-4, CIS Control 1.4',
      unsecured_rack: 'NIST SP 800-53 PE-3, ISO 27001 A.11.1.2',
      cable_issues: 'TIA-606-C, NIST SP 800-53 PE-9',
      propped_door: 'NIST SP 800-53 PE-3, ISO 27001 A.11.1.1',
      screen_visibility: 'NIST SP 800-53 PE-5, PCI DSS 9.1.1',
      missing_lock: 'NIST SP 800-53 PE-3, CIS Control 1.6',
      no_cctv: 'NIST SP 800-53 PE-6, ISO 27001 A.11.1.1',
      tailgating_risk: 'NIST SP 800-53 PE-3, ISO 27001 A.11.1.2',
    };

    return {
      id: `pvuln-${timestamp}-${rule.type}`,
      type: rule.type,
      title: rule.name,
      description: rule.description,
      severity: severityMap[rule.type],
      location: {
        x: Math.random() * 0.6 + 0.1,
        y: Math.random() * 0.6 + 0.1,
        width: 0.15 + Math.random() * 0.2,
        height: 0.15 + Math.random() * 0.2,
      },
      remediation: remediations[rule.type],
      complianceRef: complianceRefs[rule.type],
      detectedAt: timestamp,
      confidence: rule.minConfidence + Math.random() * (1 - rule.minConfidence),
    };
  }
}

export const physicalVulnService = PhysicalVulnDetectionService.getInstance();
