/**
 * Database Service
 *
 * Local SQLite storage via expo-sqlite for persisting
 * scan results, reports, and audit data.
 */
import type { Report, Finding } from '../types';

let SQLite: any = null;
try {
  SQLite = require('expo-sqlite');
} catch {
  console.warn('[DatabaseService] expo-sqlite not available');
}

export class DatabaseService {
  private static instance: DatabaseService;
  private db: any = null;

  static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  async initialize(): Promise<void> {
    if (!SQLite) return;

    try {
      this.db = await SQLite.openDatabaseAsync('arsec.db');

      await this.db.execAsync(`
        CREATE TABLE IF NOT EXISTS reports (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          framework TEXT,
          status TEXT DEFAULT 'draft',
          created_at INTEGER NOT NULL,
          updated_at INTEGER,
          watermark INTEGER DEFAULT 0,
          data TEXT
        );

        CREATE TABLE IF NOT EXISTS findings (
          id TEXT PRIMARY KEY,
          report_id TEXT,
          title TEXT NOT NULL,
          description TEXT,
          severity TEXT NOT NULL,
          category TEXT,
          device_id TEXT,
          timestamp INTEGER NOT NULL,
          remediation TEXT,
          compliance_ref TEXT,
          FOREIGN KEY (report_id) REFERENCES reports(id)
        );

        CREATE TABLE IF NOT EXISTS scan_history (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          type TEXT NOT NULL,
          started_at INTEGER NOT NULL,
          completed_at INTEGER,
          devices_found INTEGER DEFAULT 0,
          findings_count INTEGER DEFAULT 0,
          data TEXT
        );

        CREATE TABLE IF NOT EXISTS audit_sessions (
          id TEXT PRIMARY KEY,
          framework TEXT NOT NULL,
          assessor TEXT,
          organization TEXT,
          started_at INTEGER NOT NULL,
          completed_at INTEGER,
          checklist TEXT,
          status TEXT DEFAULT 'in-progress'
        );
      `);
    } catch (error) {
      console.error('[DatabaseService] Init failed:', error);
    }
  }

  // Reports
  async saveReport(report: Report): Promise<void> {
    if (!this.db) return;
    await this.db.runAsync(
      `INSERT OR REPLACE INTO reports (id, title, framework, status, created_at, updated_at, watermark, data)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        report.id,
        report.title,
        report.framework || null,
        report.status || 'draft',
        report.createdAt,
        Date.now(),
        report.watermark ? 1 : 0,
        JSON.stringify(report),
      ]
    );
  }

  async getReports(): Promise<Report[]> {
    if (!this.db) return [];
    const rows = await this.db.getAllAsync(
      'SELECT data FROM reports ORDER BY created_at DESC'
    );
    return rows.map((r: any) => JSON.parse(r.data));
  }

  async getReport(id: string): Promise<Report | null> {
    if (!this.db) return null;
    const row = await this.db.getFirstAsync(
      'SELECT data FROM reports WHERE id = ?',
      [id]
    );
    return row ? JSON.parse(row.data) : null;
  }

  async deleteReport(id: string): Promise<void> {
    if (!this.db) return;
    await this.db.runAsync('DELETE FROM findings WHERE report_id = ?', [id]);
    await this.db.runAsync('DELETE FROM reports WHERE id = ?', [id]);
  }

  // Findings
  async saveFindings(reportId: string, findings: Finding[]): Promise<void> {
    if (!this.db) return;
    for (const f of findings) {
      await this.db.runAsync(
        `INSERT OR REPLACE INTO findings
         (id, report_id, title, description, severity, category, device_id, timestamp, remediation, compliance_ref)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          f.id,
          reportId,
          f.title,
          f.description || null,
          f.severity,
          f.category || null,
          f.deviceId || null,
          f.timestamp,
          f.remediation || null,
          f.complianceRef || null,
        ]
      );
    }
  }

  // Scan history
  async saveScanHistory(scan: {
    type: string;
    startedAt: number;
    completedAt?: number;
    devicesFound: number;
    findingsCount: number;
    data?: any;
  }): Promise<void> {
    if (!this.db) return;
    await this.db.runAsync(
      `INSERT INTO scan_history (type, started_at, completed_at, devices_found, findings_count, data)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        scan.type,
        scan.startedAt,
        scan.completedAt || null,
        scan.devicesFound,
        scan.findingsCount,
        scan.data ? JSON.stringify(scan.data) : null,
      ]
    );
  }
}

export const databaseService = DatabaseService.getInstance();
