/**
 * Audit Trail / Transparency Logging Service
 *
 * SRS Section 6.3: "Clear logging of all assessment activities"
 * Provides an immutable audit trail of all scanning, analysis, and export actions.
 */
import * as FileSystem from 'expo-file-system/legacy';

export type AuditAction =
  | 'session_start'
  | 'session_end'
  | 'scan_wifi'
  | 'scan_ble'
  | 'scan_ports'
  | 'ar_session_start'
  | 'ar_session_end'
  | 'device_recognized'
  | 'threat_detected'
  | 'report_generated'
  | 'report_exported'
  | 'report_signed'
  | 'consent_accepted'
  | 'authorization_provided'
  | 'settings_changed'
  | 'geofence_triggered'
  | 'rate_limit_hit'
  | 'data_deleted'
  | 'backup_created'
  | 'multiplayer_joined'
  | 'training_started'
  | 'training_completed';

export interface AuditLogEntry {
  id: string;
  timestamp: number;
  action: AuditAction;
  details: string;
  metadata?: Record<string, unknown>;
  sessionId?: string;
  userId?: string;
}

class AuditTrailService {
  private static instance: AuditTrailService;
  private logs: AuditLogEntry[] = [];
  private logCounter = 0;
  private maxInMemoryLogs = 500;
  private persistPath: string | null = null;

  static getInstance(): AuditTrailService {
    if (!AuditTrailService.instance) {
      AuditTrailService.instance = new AuditTrailService();
    }
    return AuditTrailService.instance;
  }

  private constructor() {
    if (FileSystem.documentDirectory) {
      this.persistPath = `${FileSystem.documentDirectory}arsec-audit-trail.jsonl`;
    }
  }

  /** Log an action to the audit trail */
  log(
    action: AuditAction,
    details: string,
    metadata?: Record<string, unknown>,
    sessionId?: string
  ): void {
    this.logCounter += 1;
    const entry: AuditLogEntry = {
      id: `audit-${Date.now()}-${this.logCounter}`,
      timestamp: Date.now(),
      action,
      details,
      metadata,
      sessionId,
    };

    this.logs.push(entry);

    // Persist to disk in background
    this.appendToDisk(entry).catch(() => {
      /* swallow — disk may not be available */
    });

    // Trim in-memory buffer
    if (this.logs.length > this.maxInMemoryLogs) {
      this.logs = this.logs.slice(-this.maxInMemoryLogs);
    }
  }

  /** Get all in-memory logs (most recent maxInMemoryLogs entries) */
  getLogs(): AuditLogEntry[] {
    return [...this.logs];
  }

  /** Get logs filtered by action type */
  getLogsByAction(action: AuditAction): AuditLogEntry[] {
    return this.logs.filter((l) => l.action === action);
  }

  /** Get logs for a specific session */
  getLogsBySession(sessionId: string): AuditLogEntry[] {
    return this.logs.filter((l) => l.sessionId === sessionId);
  }

  /** Export all logs as JSON string */
  exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }

  /** Export as JSONL (one JSON object per line) */
  exportLogsJSONL(): string {
    return this.logs.map((l) => JSON.stringify(l)).join('\n');
  }

  /** Clear in-memory logs (disk trail preserved) */
  clearMemoryLogs(): void {
    this.log('data_deleted', 'In-memory audit logs cleared');
    this.logs = [];
  }

  /** Load persisted logs from disk */
  async loadFromDisk(): Promise<void> {
    if (!this.persistPath) return;
    try {
      const info = await FileSystem.getInfoAsync(this.persistPath);
      if (!info.exists) return;

      const content = await FileSystem.readAsStringAsync(this.persistPath);
      const lines = content.split('\n').filter((l) => l.trim());
      const parsed = lines.map((l) => {
        try {
          return JSON.parse(l) as AuditLogEntry;
        } catch {
          return null;
        }
      }).filter((e): e is AuditLogEntry => e !== null);

      this.logs = parsed.slice(-this.maxInMemoryLogs);
    } catch {
      // File may not exist yet
    }
  }

  /** Get log count */
  getCount(): number {
    return this.logs.length;
  }

  /** Get human-readable summary of recent activity */
  getSummary(lastN = 10): string {
    const recent = this.logs.slice(-lastN);
    return recent
      .map(
        (l) =>
          `[${new Date(l.timestamp).toISOString()}] ${l.action}: ${l.details}`
      )
      .join('\n');
  }

  private async appendToDisk(entry: AuditLogEntry): Promise<void> {
    if (!this.persistPath) return;
    const line = JSON.stringify(entry) + '\n';
    try {
      const info = await FileSystem.getInfoAsync(this.persistPath);
      if (info.exists) {
        const existing = await FileSystem.readAsStringAsync(this.persistPath);
        await FileSystem.writeAsStringAsync(this.persistPath, existing + line);
      } else {
        await FileSystem.writeAsStringAsync(this.persistPath, line);
      }
    } catch {
      // Disk write failure is non-fatal
    }
  }
}

export const auditTrailService = AuditTrailService.getInstance();
