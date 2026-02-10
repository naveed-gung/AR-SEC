/**
 * Report Generation Service
 *
 * Generates PDF reports using expo-print from HTML templates.
 * Supports sharing via expo-sharing.
 */
import type { Report, Finding } from '../types';
import { Colors } from '../constants/theme';
import { Config } from '../constants/config';

let Print: any = null;
let Sharing: any = null;
let FileSystem: any = null;

try {
  Print = require('expo-print');
  Sharing = require('expo-sharing');
  FileSystem = require('expo-file-system');
} catch {
  console.warn('[ReportService] expo-print/sharing not available');
}

export class ReportService {
  private static instance: ReportService;

  static getInstance(): ReportService {
    if (!ReportService.instance) {
      ReportService.instance = new ReportService();
    }
    return ReportService.instance;
  }

  async generatePDF(report: Report): Promise<string | null> {
    if (!Print) {
      console.warn('[ReportService] expo-print not available');
      return null;
    }

    const html = this.buildHTML(report);

    try {
      const { uri } = await Print.printToFileAsync({
        html,
        base64: false,
      });
      return uri;
    } catch (error) {
      console.error('[ReportService] PDF generation failed:', error);
      return null;
    }
  }

  async shareReport(uri: string): Promise<void> {
    if (!Sharing) return;
    const isAvailable = await Sharing.isAvailableAsync();
    if (isAvailable) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share AR-SEC Report',
      });
    }
  }

  private buildHTML(report: Report): string {
    const findings = report.findings || [];
    const criticalCount = findings.filter((f) => (f.severity ?? f.riskLevel) === 'critical').length;
    const highCount = findings.filter((f) => (f.severity ?? f.riskLevel) === 'high').length;

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Courier New', monospace;
            background: #0a0f0a;
            color: #e0e0e0;
            padding: 40px;
          }
          .header {
            border-bottom: 2px solid ${Colors.primary};
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .title {
            font-size: 28px;
            color: ${Colors.primary};
            letter-spacing: 4px;
          }
          .subtitle {
            font-size: 12px;
            color: #888;
            margin-top: 8px;
            letter-spacing: 2px;
          }
          .section {
            margin-bottom: 24px;
          }
          .section-title {
            font-size: 14px;
            color: ${Colors.primary};
            letter-spacing: 3px;
            margin-bottom: 12px;
            border-left: 3px solid ${Colors.primary};
            padding-left: 12px;
          }
          .stat-row {
            display: flex;
            gap: 20px;
            margin-bottom: 16px;
          }
          .stat-box {
            border: 1px solid #333;
            padding: 12px;
            flex: 1;
            text-align: center;
          }
          .stat-value {
            font-size: 24px;
            color: ${Colors.primary};
          }
          .stat-label {
            font-size: 10px;
            color: #888;
            letter-spacing: 2px;
            margin-top: 4px;
          }
          .finding {
            border: 1px solid #333;
            padding: 12px;
            margin-bottom: 8px;
          }
          .finding-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 6px;
          }
          .finding-title {
            font-size: 13px;
            color: #e0e0e0;
          }
          .severity {
            font-size: 10px;
            letter-spacing: 2px;
            padding: 2px 8px;
          }
          .severity-critical { color: ${Colors.danger}; border: 1px solid ${Colors.danger}; }
          .severity-high { color: ${Colors.warning}; border: 1px solid ${Colors.warning}; }
          .severity-medium { color: ${Colors.accent}; border: 1px solid ${Colors.accent}; }
          .severity-low { color: ${Colors.info}; border: 1px solid ${Colors.info}; }
          .finding-desc {
            font-size: 11px;
            color: #aaa;
            line-height: 1.4;
          }
          .footer {
            border-top: 1px solid #333;
            padding-top: 16px;
            margin-top: 30px;
            text-align: center;
            font-size: 10px;
            color: #666;
          }
          ${report.watermark ? `
          .watermark {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 60px;
            color: rgba(212, 164, 38, 0.05);
            letter-spacing: 10px;
            pointer-events: none;
          }` : ''}
        </style>
      </head>
      <body>
        ${report.watermark ? '<div class="watermark">CONFIDENTIAL</div>' : ''}
        <div class="header">
          <div class="title">AR-SEC REPORT</div>
          <div class="subtitle">${report.title || 'Security Assessment'} // ${new Date(report.createdAt).toISOString()}</div>
        </div>

        <div class="section">
          <div class="section-title">EXECUTIVE SUMMARY</div>
          <div class="stat-row">
            <div class="stat-box">
              <div class="stat-value">${findings.length}</div>
              <div class="stat-label">TOTAL FINDINGS</div>
            </div>
            <div class="stat-box">
              <div class="stat-value" style="color: ${Colors.danger}">${criticalCount}</div>
              <div class="stat-label">CRITICAL</div>
            </div>
            <div class="stat-box">
              <div class="stat-value" style="color: ${Colors.warning}">${highCount}</div>
              <div class="stat-label">HIGH</div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">FINDINGS</div>
          ${findings.map((f) => `
            <div class="finding">
              <div class="finding-header">
                <span class="finding-title">${f.title}</span>
                <span class="severity severity-${f.severity ?? f.riskLevel}">${(f.severity ?? f.riskLevel)?.toString().toUpperCase()}</span>
              </div>
              <div class="finding-desc">${f.description || ''}</div>
            </div>
          `).join('')}
        </div>

        <div class="footer">
          Generated by AR-SEC v${Config.VERSION} // ${Config.AUTHOR_PORTFOLIO}<br/>
          Framework: ${report.framework || 'N/A'} // Classification: ${report.watermark ? 'CONFIDENTIAL' : 'INTERNAL'}
        </div>
      </body>
      </html>
    `;
  }
}

export const reportService = ReportService.getInstance();
