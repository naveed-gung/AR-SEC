/**
 * Export Service
 *
 * Handles report export in multiple formats: PDF, JSON, CSV, PNG.
 * SRS REQ-DOC-009 export requirements.
 */
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';
import type { SecurityReport, SecurityFinding } from '../types';
import { RiskLevel } from '../constants/security';

export type ExportFormat = 'pdf' | 'json' | 'csv' | 'png';

class ExportService {
  private static instance: ExportService;

  private constructor() {}

  static getInstance(): ExportService {
    if (!ExportService.instance) {
      ExportService.instance = new ExportService();
    }
    return ExportService.instance;
  }

  /**
   * Export report in specified format and share via system sheet
   */
  async exportReport(report: SecurityReport, format: ExportFormat): Promise<string> {
    switch (format) {
      case 'pdf':
        return this.exportPDF(report);
      case 'json':
        return this.exportJSON(report);
      case 'csv':
        return this.exportCSV(report);
      case 'png':
        return this.exportPNG(report);
      default:
        throw new Error(`Unsupported format: ${format}`);
    }
  }

  /**
   * PDF export via expo-print
   */
  private async exportPDF(report: SecurityReport): Promise<string> {
    const html = this.buildHTMLReport(report);
    const { uri } = await Print.printToFileAsync({ html, base64: false });
    const destUri = `${FileSystem.documentDirectory}arsec-report-${report.id}.pdf`;
    await FileSystem.moveAsync({ from: uri, to: destUri });
    await this.share(destUri);
    return destUri;
  }

  /**
   * JSON export for SIEM integration
   */
  private async exportJSON(report: SecurityReport): Promise<string> {
    const data = {
      meta: {
        tool: 'AR-SEC',
        version: '1.0.0',
        exportedAt: new Date().toISOString(),
        format: 'arsec-report-v1',
      },
      report: {
        id: report.id,
        title: report.title,
        type: report.type,
        framework: report.framework,
        createdAt: new Date(report.createdAt).toISOString(),
        updatedAt: new Date(report.updatedAt).toISOString(),
        status: report.status,
        summary: report.summary,
        metadata: report.metadata,
      },
      findings: report.findings.map((f) => ({
        id: f.id,
        title: f.title,
        description: f.description,
        severity: f.severity ?? f.riskLevel,
        riskLevel: f.riskLevel,
        category: f.category,
        deviceId: f.deviceId,
        networkId: f.networkId,
        cveId: f.cveId,
        complianceRef: f.complianceRef,
        remediation: f.remediation,
        timestamp: new Date(f.timestamp).toISOString(),
        isResolved: f.isResolved,
      })),
      devices: report.devices.map((d) => ({
        id: d.id,
        name: d.name,
        type: d.type,
        manufacturer: d.manufacturer,
        riskScore: d.riskScore,
        riskLevel: d.riskLevel,
        openPorts: d.openPorts,
        services: d.services,
        cveIds: d.cveIds,
      })),
      networks: report.networks.map((n) => ({
        ssid: n.ssid,
        bssid: n.bssid,
        encryption: n.encryption,
        signalStrength: n.signalStrength,
        channel: n.channel,
        isHidden: n.isHidden,
        isRogueAP: n.isRogueAP,
      })),
    };

    const json = JSON.stringify(data, null, 2);
    const uri = `${FileSystem.documentDirectory}arsec-report-${report.id}.json`;
    await FileSystem.writeAsStringAsync(uri, json);
    await this.share(uri);
    return uri;
  }

  /**
   * CSV export for spreadsheet analysis
   */
  private async exportCSV(report: SecurityReport): Promise<string> {
    const headers = [
      'Finding ID',
      'Title',
      'Severity',
      'Category',
      'Device ID',
      'CVE ID',
      'Compliance Ref',
      'Description',
      'Remediation',
      'Resolved',
      'Timestamp',
    ];

    const rows = report.findings.map((f) => [
      this.csvEscape(f.id),
      this.csvEscape(f.title),
      this.csvEscape((f.severity ?? f.riskLevel) as string),
      this.csvEscape(f.category),
      this.csvEscape(f.deviceId ?? ''),
      this.csvEscape(f.cveId ?? ''),
      this.csvEscape(f.complianceRef ?? ''),
      this.csvEscape(f.description),
      this.csvEscape(f.remediation),
      f.isResolved ? 'Yes' : 'No',
      new Date(f.timestamp).toISOString(),
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const uri = `${FileSystem.documentDirectory}arsec-report-${report.id}.csv`;
    await FileSystem.writeAsStringAsync(uri, csv);
    await this.share(uri);
    return uri;
  }

  /**
   * PNG screenshot export — generates report summary as HTML then captures
   */
  private async exportPNG(report: SecurityReport): Promise<string> {
    // Generate a compact summary HTML and export as PDF → share
    // (True PNG screenshot requires react-native-view-shot, fallback to PDF)
    const html = this.buildSummaryHTML(report);
    const { uri } = await Print.printToFileAsync({ html, base64: false });
    const destUri = `${FileSystem.documentDirectory}arsec-summary-${report.id}.pdf`;
    await FileSystem.moveAsync({ from: uri, to: destUri });
    await this.share(destUri);
    return destUri;
  }

  private csvEscape(value: string): string {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  }

  private async share(uri: string): Promise<void> {
    const isAvailable = await Sharing.isAvailableAsync();
    if (isAvailable) {
      await Sharing.shareAsync(uri);
    }
  }

  private buildHTMLReport(report: SecurityReport): string {
    const findings = report.findings || [];
    return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>AR-SEC Report</title>
<style>
  body { font-family: 'Courier New', monospace; background: #0a0f0a; color: #c5d1c5; padding: 24px; }
  h1 { color: #d4a426; letter-spacing: 4px; border-bottom: 1px solid #d4a426; padding-bottom: 8px; }
  h2 { color: #2ecc40; letter-spacing: 2px; margin-top: 24px; }
  .finding { background: #141f14; border: 1px solid #1e2e1e; border-radius: 4px; padding: 12px; margin: 8px 0; }
  .severity { padding: 2px 8px; border-radius: 2px; font-size: 11px; font-weight: bold; }
  .severity-critical { background: #ff4136; color: white; }
  .severity-high { background: #ff6b63; color: white; }
  .severity-medium { background: #ff8c00; color: white; }
  .severity-low { background: #f5a623; color: black; }
  .severity-info { background: #7fdbca; color: black; }
  .meta { font-size: 11px; color: #6b7a5a; }
  .stats { display: flex; gap: 16px; flex-wrap: wrap; margin: 16px 0; }
  .stat { background: #141f14; border: 1px solid #1e2e1e; padding: 12px; border-radius: 4px; text-align: center; min-width: 80px; }
  .stat-value { font-size: 24px; color: #d4a426; font-weight: bold; }
  .stat-label { font-size: 10px; color: #6b7a5a; }
</style></head><body>
<h1>AR-SEC // ${report.title}</h1>
<p class="meta">Generated: ${new Date().toISOString()} | Assessor: ${report.metadata?.assessorName || 'N/A'} | Framework: ${report.framework || 'General'}</p>
<div class="stats">
  <div class="stat"><div class="stat-value">${report.summary?.overallRiskScore ?? 0}</div><div class="stat-label">RISK SCORE</div></div>
  <div class="stat"><div class="stat-value">${report.summary?.totalFindings ?? findings.length}</div><div class="stat-label">FINDINGS</div></div>
  <div class="stat"><div class="stat-value">${report.summary?.criticalCount ?? 0}</div><div class="stat-label">CRITICAL</div></div>
  <div class="stat"><div class="stat-value">${report.summary?.highCount ?? 0}</div><div class="stat-label">HIGH</div></div>
</div>
<h2>FINDINGS</h2>
${findings.map((f) => `
<div class="finding">
  <strong>${f.title}</strong> <span class="severity severity-${f.severity ?? f.riskLevel}">${((f.severity ?? f.riskLevel) as string).toUpperCase()}</span>
  <p>${f.description}</p>
  <p><strong>Remediation:</strong> ${f.remediation}</p>
  ${f.complianceRef ? `<p class="meta">Compliance: ${f.complianceRef}</p>` : ''}
</div>`).join('')}
<p class="meta" style="margin-top:24px;">SECURITY ASSESSMENT MODE // AR-SEC v1.0.0 // ${report.watermark ? 'CONFIDENTIAL' : ''}</p>
</body></html>`;
  }

  private buildSummaryHTML(report: SecurityReport): string {
    return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
  body { font-family: 'Courier New', monospace; background: #0a0f0a; color: #c5d1c5; padding: 24px; text-align: center; }
  h1 { color: #d4a426; }
  .score { font-size: 72px; color: #d4a426; margin: 24px 0; }
</style></head><body>
<h1>AR-SEC ASSESSMENT SUMMARY</h1>
<div class="score">${report.summary?.overallRiskScore ?? 0}</div>
<p>Total Findings: ${report.findings?.length ?? 0}</p>
<p>Framework: ${report.framework || 'General'}</p>
<p style="color:#6b7a5a;">Generated: ${new Date().toISOString()}</p>
</body></html>`;
  }
}

export const exportService = ExportService.getInstance();
