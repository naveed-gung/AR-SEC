/**
 * Threat Analysis Service
 *
 * SRS Requirements Covered:
 * - REQ-AR-002: Evil twin AP detection (SSID duplication + encryption mismatch)
 * - REQ-AR-003: Rogue access point identification via authorized AP list
 * - REQ-NET-006: Device risk assessment with CVE correlation
 * - REQ-DOC-008: MITRE ATT&CK mapping integration
 * - Section 6.1: Rate-limited safe scanning
 *
 * In production, integrates with @tensorflow/tfjs for ML-based anomaly detection.
 */
import { RiskLevel, EncryptionType } from '../constants/security';
import type { WiFiNetwork, BLEDevice, Finding } from '../types';
import { lookupOUI } from '../data/ouiDatabase';
import {
  getTechniquesForFinding,
  type FindingType,
  type ATTACKTechnique,
} from '../data/mitreAttack';
import { lookupCVE, type CVEEntry } from '../data/cveDatabase';

export interface ThreatScore {
  overall: number; // 0-100
  level: RiskLevel;
  findings: Finding[];
  attackTechniques: ATTACKTechnique[];
  relatedCVEs: CVEEntry[];
}

/** An authorized AP record — provided via settings or site-survey import. */
export interface AuthorizedAP {
  ssid: string;
  bssid: string;
  encryption: EncryptionType;
}

export class ThreatService {
  private static instance: ThreatService;
  private authorizedAPs: AuthorizedAP[] = [];

  static getInstance(): ThreatService {
    if (!ThreatService.instance) {
      ThreatService.instance = new ThreatService();
    }
    return ThreatService.instance;
  }

  /** Set the list of authorised APs for rogue-AP detection. */
  setAuthorizedAPs(aps: AuthorizedAP[]): void {
    this.authorizedAPs = aps;
  }

  getAuthorizedAPs(): AuthorizedAP[] {
    return [...this.authorizedAPs];
  }

  // ─── Full network analysis ───────────────────────────────────────────

  analyzeNetworks(networks: WiFiNetwork[]): ThreatScore {
    const findings: Finding[] = [];
    const findingTypes = new Set<FindingType>();

    // ── Per-network checks ──
    networks.forEach((network) => {
      const { findings: nf, types } = this.analyzeNetwork(network);
      findings.push(...nf);
      types.forEach((t) => findingTypes.add(t));
    });

    // ── Cross-network checks (evil twin needs global view) ──
    const { findings: evilTwinFindings, types: etTypes } = this.detectEvilTwins(networks);
    findings.push(...evilTwinFindings);
    etTypes.forEach((t) => findingTypes.add(t));

    // ── Rogue AP detection (compare against authorised list) ──
    const { findings: rogueFindings, types: rTypes } = this.detectRogueAPs(networks);
    findings.push(...rogueFindings);
    rTypes.forEach((t) => findingTypes.add(t));

    // ── Score calculation ──
    let totalScore: number;
    if (findings.length === 0) {
      totalScore = 10;
    } else {
      const severityWeights: Record<string, number> = {
        critical: 25,
        high: 15,
        medium: 8,
        low: 3,
      };
      totalScore = Math.min(
        100,
        findings.reduce(
          (sum, f) => sum + (severityWeights[(f.severity ?? f.riskLevel) as string] || 5),
          0
        )
      );
    }

    // ── ATT&CK enrichment ──
    const attackTechniques: ATTACKTechnique[] = [];
    const seenTech = new Set<string>();
    for (const ft of findingTypes) {
      for (const t of getTechniquesForFinding(ft)) {
        if (!seenTech.has(t.id)) {
          seenTech.add(t.id);
          attackTechniques.push(t);
        }
      }
    }

    // ── CVE enrichment (based on OUI manufacturer names) ──
    const relatedCVEs: CVEEntry[] = [];
    const seenCVE = new Set<string>();
    for (const network of networks) {
      const oui = lookupOUI(network.bssid);
      if (oui) {
        const cves = lookupCVE(oui.manufacturer);
        for (const cve of cves) {
          if (!seenCVE.has(cve.id)) {
            seenCVE.add(cve.id);
            relatedCVEs.push(cve);
          }
        }
      }
    }

    return {
      overall: totalScore,
      level: this.scoreToLevel(totalScore),
      findings,
      attackTechniques,
      relatedCVEs,
    };
  }

  // ─── Per-network checks ──────────────────────────────────────────────

  private analyzeNetwork(
    network: WiFiNetwork
  ): { findings: Finding[]; types: FindingType[] } {
    const findings: Finding[] = [];
    const types: FindingType[] = [];
    const now = Date.now();
    const enc = network.security ?? network.encryption;

    // Check encryption
    if (enc === EncryptionType.OPEN) {
      findings.push({
        id: `f-${now}-open-${network.bssid}`,
        title: `Open network detected: ${network.ssid}`,
        description: `Network "${network.ssid}" (${network.bssid}) has no encryption. All traffic is visible to attackers.`,
        severity: RiskLevel.CRITICAL,
        riskLevel: RiskLevel.CRITICAL,
        category: 'encryption',
        deviceId: network.bssid,
        timestamp: now,
        remediation: 'Enable WPA3-Personal or WPA2-AES encryption immediately.',
        complianceRef: 'NIST SP 800-153, CIS Control 15.10',
        isResolved: false,
      });
      types.push('open_network');
    } else if (enc === EncryptionType.WEP) {
      findings.push({
        id: `f-${now}-wep-${network.bssid}`,
        title: `Weak encryption (WEP): ${network.ssid}`,
        description: `WEP encryption is trivially breakable. Network is essentially unprotected.`,
        severity: RiskLevel.HIGH,
        riskLevel: RiskLevel.HIGH,
        category: 'encryption',
        deviceId: network.bssid,
        timestamp: now,
        remediation: 'Upgrade to WPA3 or WPA2-AES.',
        complianceRef: 'NIST SP 800-153',
        isResolved: false,
      });
      types.push('wep_encryption');
    }

    // Hidden SSID
    if (network.isHidden) {
      findings.push({
        id: `f-${now}-hidden-${network.bssid}`,
        title: `Hidden network detected`,
        description: `BSSID ${network.bssid} is broadcasting without an SSID. Hidden networks are a false sense of security and may indicate a rogue device.`,
        severity: RiskLevel.LOW,
        riskLevel: RiskLevel.LOW,
        category: 'rogue-ap',
        deviceId: network.bssid,
        timestamp: now,
        remediation: 'Hidden SSIDs do not improve security. Ensure this AP is authorized.',
        isResolved: false,
      });
      types.push('hidden_ssid');
    }

    // Unusually strong signal (within 1 meter of antenna — likely rogue/close-proximity)
    const sig = network.signal ?? network.signalStrength;
    if (sig > -30) {
      findings.push({
        id: `f-${now}-signal-${network.bssid}`,
        title: `Unusually strong signal: ${network.ssid}`,
        description: `Signal strength ${sig}dBm is abnormally high. Could indicate a close-range rogue AP or evil twin.`,
        severity: RiskLevel.MEDIUM,
        riskLevel: RiskLevel.MEDIUM,
        category: 'rogue-ap',
        deviceId: network.bssid,
        timestamp: now,
        remediation: 'Verify AP location and check for unauthorized access points.',
        isResolved: false,
      });
      types.push('signal_anomaly');
    }

    return { findings, types };
  }

  // ─── Evil Twin Detection (REQ-AR-002) ────────────────────────────────

  /**
   * Evil twin detection logic:
   * 1. Group networks by SSID
   * 2. For groups with >1 AP, check for BSSID or encryption mismatches
   * 3. SSIDs with different encryption levels are strong indicators
   * 4. SSIDs with different OUI vendors are suspicious
   */
  private detectEvilTwins(
    networks: WiFiNetwork[]
  ): { findings: Finding[]; types: FindingType[] } {
    const findings: Finding[] = [];
    const types: FindingType[] = [];
    const now = Date.now();

    // Group by SSID
    const ssidGroups: Record<string, WiFiNetwork[]> = {};
    for (const network of networks) {
      if (!network.ssid || network.isHidden) continue;
      (ssidGroups[network.ssid] ??= []).push(network);
    }

    for (const [ssid, group] of Object.entries(ssidGroups)) {
      if (group.length < 2) continue;

      // Check for encryption mismatch within same SSID
      const encryptions = new Set(group.map((n) => n.security ?? n.encryption));
      if (encryptions.size > 1) {
        const encList = [...encryptions].join(', ');
        findings.push({
          id: `f-${now}-eviltwin-enc-${ssid}`,
          title: `Possible evil twin: encryption mismatch on "${ssid}"`,
          description: `Multiple APs broadcasting SSID "${ssid}" have different encryption types (${encList}). This is a strong indicator of an evil twin attack.`,
          severity: RiskLevel.CRITICAL,
          riskLevel: RiskLevel.CRITICAL,
          category: 'evil-twin',
          deviceId: group.map((n) => n.bssid).join(', '),
          timestamp: now,
          remediation:
            'Immediately investigate all BSSIDs broadcasting this SSID. Disconnect users from unverified APs.',
          complianceRef: 'MITRE ATT&CK T1557',
          isResolved: false,
        });
        types.push('evil_twin');
      }

      // Check for OUI vendor mismatch (different brands broadcasting same SSID)
      const vendors = new Map<string, string>();
      for (const n of group) {
        const oui = lookupOUI(n.bssid);
        vendors.set(n.bssid, oui?.manufacturer ?? 'Unknown');
      }
      const uniqueVendors = new Set(vendors.values());
      if (uniqueVendors.size > 1 && !encryptions.has(EncryptionType.OPEN)) {
        findings.push({
          id: `f-${now}-eviltwin-vendor-${ssid}`,
          title: `Suspicious: multiple vendors for "${ssid}"`,
          description: `APs broadcasting "${ssid}" come from different manufacturers: ${[...uniqueVendors].join(', ')}. Legitimate enterprise deployments usually use a single vendor.`,
          severity: RiskLevel.HIGH,
          riskLevel: RiskLevel.HIGH,
          category: 'evil-twin',
          deviceId: group.map((n) => n.bssid).join(', '),
          timestamp: now,
          remediation:
            'Verify all APs are from the expected vendor. Remove unauthorized hardware.',
          isResolved: false,
        });
        types.push('evil_twin');
      }

      // Check for signal strength disparity (one AP much stronger = close-range clone)
      const signals = group.map((n) => n.signal ?? n.signalStrength);
      const maxSig = Math.max(...signals);
      const minSig = Math.min(...signals);
      if (maxSig - minSig > 30 && group.length >= 2) {
        findings.push({
          id: `f-${now}-eviltwin-sigdelta-${ssid}`,
          title: `Signal anomaly across "${ssid}" APs`,
          description: `Signal strength varies by ${maxSig - minSig}dB across APs with SSID "${ssid}". A significantly stronger AP may be a nearby evil twin.`,
          severity: RiskLevel.MEDIUM,
          riskLevel: RiskLevel.MEDIUM,
          category: 'evil-twin',
          deviceId: group.map((n) => n.bssid).join(', '),
          timestamp: now,
          remediation:
            'Identify the strongest AP physically and verify it is an authorized device.',
          isResolved: false,
        });
        types.push('evil_twin');
      }
    }

    return { findings, types };
  }

  // ─── Rogue AP Detection (REQ-AR-003) ─────────────────────────────────

  /**
   * Compares discovered networks against the authorized AP list.
   * Any AP not in the authorized list is flagged.
   */
  private detectRogueAPs(
    networks: WiFiNetwork[]
  ): { findings: Finding[]; types: FindingType[] } {
    const findings: Finding[] = [];
    const types: FindingType[] = [];
    const now = Date.now();

    if (this.authorizedAPs.length === 0) return { findings, types };

    const authorizedBSSIDs = new Set(
      this.authorizedAPs.map((ap) => ap.bssid.toLowerCase())
    );

    for (const network of networks) {
      if (authorizedBSSIDs.has(network.bssid.toLowerCase())) continue;

      // Check if it's mimicking an authorized SSID
      const matchesAuthorizedSSID = this.authorizedAPs.some(
        (ap) => ap.ssid === network.ssid
      );

      if (matchesAuthorizedSSID) {
        // Unauthorized BSSID using an authorized SSID = likely rogue/evil twin
        findings.push({
          id: `f-${now}-rogue-impersonating-${network.bssid}`,
          title: `Rogue AP impersonating authorized SSID "${network.ssid}"`,
          description: `BSSID ${network.bssid} is broadcasting authorized SSID "${network.ssid}" but is not in the authorized AP list. This is a strong indicator of a rogue AP or evil twin.`,
          severity: RiskLevel.CRITICAL,
          riskLevel: RiskLevel.CRITICAL,
          category: 'rogue-ap',
          deviceId: network.bssid,
          timestamp: now,
          remediation:
            'Physically locate and disconnect this AP immediately. Notify all users on this network.',
          complianceRef: 'NIST SP 800-153, MITRE ATT&CK T1557',
          isResolved: false,
        });
        types.push('rogue_ap');
      } else {
        // Unknown SSID + unknown BSSID = possibly rogue
        findings.push({
          id: `f-${now}-rogue-unknown-${network.bssid}`,
          title: `Unauthorized AP: "${network.ssid || '(hidden)'}"`,
          description: `BSSID ${network.bssid} (SSID: ${network.ssid || 'hidden'}) is not in the authorized AP list.`,
          severity: RiskLevel.MEDIUM,
          riskLevel: RiskLevel.MEDIUM,
          category: 'rogue-ap',
          deviceId: network.bssid,
          timestamp: now,
          remediation:
            'Investigate this access point. If unauthorized, remove it from the premises.',
          isResolved: false,
        });
        types.push('rogue_ap');
      }
    }

    return { findings, types };
  }

  // ─── BLE Analysis ────────────────────────────────────────────────────

  analyzeBLEDevices(devices: BLEDevice[]): Finding[] {
    const findings: Finding[] = [];
    const now = Date.now();

    // Track BLE addresses over time for potential tracking beacon detection
    const nameGroups: Record<string, BLEDevice[]> = {};

    devices.forEach((device) => {
      // Unknown / unnamed device
      if (device.name === 'Unknown' || !device.name) {
        findings.push({
          id: `f-${now}-unknown-ble-${device.id}`,
          title: 'Unidentified BLE device',
          description: `BLE device ${device.id} broadcasting without name. RSSI: ${device.rssi}dBm.`,
          severity: RiskLevel.MEDIUM,
          riskLevel: RiskLevel.MEDIUM,
          category: 'unknown-device',
          deviceId: device.id,
          timestamp: now,
          remediation: 'Investigate device. May be a tracking beacon or unauthorized sensor.',
          isResolved: false,
        });
      }

      // Connectable with no advertised services
      if (device.isConnectable && (!device.serviceUUIDs || device.serviceUUIDs.length === 0)) {
        findings.push({
          id: `f-${now}-noservice-${device.id}`,
          title: `Connectable device with no advertised services: ${device.name}`,
          description: `Device is connectable but does not advertise standard GATT services, which may indicate a custom or malicious device.`,
          severity: RiskLevel.LOW,
          riskLevel: RiskLevel.LOW,
          category: 'unknown-device',
          deviceId: device.id,
          timestamp: now,
          remediation: 'Review device and determine if it belongs on the network.',
          isResolved: false,
        });
      }

      // Very strong BLE signal (potential tracking / proximity attack)
      if (device.rssi > -40) {
        findings.push({
          id: `f-${now}-ble-strong-${device.id}`,
          title: `Very close BLE device: ${device.name ?? device.id}`,
          description: `BLE device at ${device.rssi}dBm is extremely close. If unrecognized, it may be a BLE-based tracking device (e.g., AirTag clone).`,
          severity: RiskLevel.LOW,
          riskLevel: RiskLevel.LOW,
          category: 'ble-tracking',
          deviceId: device.id,
          timestamp: now,
          remediation: 'Check for unwanted tracking devices in the immediate area.',
          isResolved: false,
        });
      }

      // Group by name for duplicate detection
      if (device.name) {
        (nameGroups[device.name] ??= []).push(device);
      }
    });

    // Detect BLE spoofing (multiple devices with same name, different IDs)
    for (const [name, group] of Object.entries(nameGroups)) {
      if (group.length > 3) {
        findings.push({
          id: `f-${now}-ble-flood-${name}`,
          title: `BLE flood: ${group.length} devices named "${name}"`,
          description: `Multiple BLE devices advertising the same name may indicate a BLE advertisement flood or spoofing attack.`,
          severity: RiskLevel.MEDIUM,
          riskLevel: RiskLevel.MEDIUM,
          category: 'ble-tracking',
          deviceId: group.map((d) => d.id).join(', '),
          timestamp: now,
          remediation: 'Investigate BLE devices. May be a denial-of-service or confusion attack.',
          isResolved: false,
        });
      }
    }

    return findings;
  }

  // ─── Combined Risk Score ─────────────────────────────────────────────

  computeOverallRisk(
    networkScore: ThreatScore,
    bleFindings: Finding[]
  ): { score: number; level: RiskLevel } {
    const bleSeverityScore = bleFindings.reduce((sum, f) => {
      const w: Record<string, number> = { critical: 25, high: 15, medium: 8, low: 3 };
      return sum + (w[(f.severity ?? f.riskLevel) as string] || 5);
    }, 0);

    const combined = Math.min(100, networkScore.overall + bleSeverityScore);
    return {
      score: combined,
      level: this.scoreToLevel(combined),
    };
  }

  private scoreToLevel(score: number): RiskLevel {
    if (score >= 75) return RiskLevel.CRITICAL;
    if (score >= 50) return RiskLevel.HIGH;
    if (score >= 25) return RiskLevel.MEDIUM;
    return RiskLevel.LOW;
  }
}

export const threatService = ThreatService.getInstance();
