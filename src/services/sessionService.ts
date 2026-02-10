/**
 * Session Service
 *
 * Manages session isolation and auto-backup.
 * SRS Section 4.4 & 6.2: Session isolation, auto-backup every 5 min.
 */
import * as FileSystem from 'expo-file-system/legacy';
import { v4 as uuidv4 } from 'uuid';

export interface AssessmentSession {
  id: string;
  startedAt: number;
  endedAt?: number;
  title: string;
  authorizationRef?: string;
  reportIds: string[];
  backupCount: number;
}

class SessionService {
  private static instance: SessionService;
  private currentSession: AssessmentSession | null = null;
  private backupInterval: ReturnType<typeof setInterval> | null = null;
  private onBackup?: () => Promise<any>;

  private constructor() {}

  static getInstance(): SessionService {
    if (!SessionService.instance) {
      SessionService.instance = new SessionService();
    }
    return SessionService.instance;
  }

  /**
   * Start a new assessment session with full isolation
   */
  startSession(title: string, authorizationRef?: string): AssessmentSession {
    // Close any existing session first
    if (this.currentSession) {
      this.endSession();
    }

    this.currentSession = {
      id: uuidv4(),
      startedAt: Date.now(),
      title,
      authorizationRef,
      reportIds: [],
      backupCount: 0,
    };

    // Start auto-backup interval (every 5 minutes)
    this.startAutoBackup();

    return this.currentSession;
  }

  /**
   * End the current session — clears volatile data
   */
  endSession(): AssessmentSession | null {
    const session = this.currentSession;
    if (session) {
      session.endedAt = Date.now();
      this.stopAutoBackup();
      // Persist final session metadata
      this.persistSessionMeta(session);
    }
    this.currentSession = null;
    return session;
  }

  /**
   * Register auto-backup callback (typically saves Redux state snapshot)
   */
  setBackupCallback(callback: () => Promise<any>): void {
    this.onBackup = callback;
  }

  /**
   * Manual trigger for backup
   */
  async triggerBackup(): Promise<boolean> {
    if (!this.currentSession || !this.onBackup) return false;

    try {
      const data = await this.onBackup();
      const backupDir = `${FileSystem.documentDirectory}backups/`;
      await FileSystem.makeDirectoryAsync(backupDir, { intermediates: true });

      const backupPath = `${backupDir}session-${this.currentSession.id}-${Date.now()}.json`;
      await FileSystem.writeAsStringAsync(backupPath, JSON.stringify(data));
      this.currentSession.backupCount += 1;
      return true;
    } catch (err) {
      console.warn('[Session] Backup failed:', err);
      return false;
    }
  }

  /**
   * Clean up old backups (older than 7 days)
   */
  async cleanOldBackups(maxAgeDays: number = 7): Promise<number> {
    const backupDir = `${FileSystem.documentDirectory}backups/`;
    let cleaned = 0;

    try {
      const files = await FileSystem.readDirectoryAsync(backupDir);
      const cutoff = Date.now() - maxAgeDays * 86400000;

      for (const file of files) {
        const info = await FileSystem.getInfoAsync(`${backupDir}${file}`);
        if (info.exists && info.modificationTime && info.modificationTime * 1000 < cutoff) {
          await FileSystem.deleteAsync(`${backupDir}${file}`);
          cleaned++;
        }
      }
    } catch {
      // Directory may not exist yet
    }

    return cleaned;
  }

  getCurrentSession(): AssessmentSession | null {
    return this.currentSession;
  }

  isSessionActive(): boolean {
    return this.currentSession !== null;
  }

  addReportToSession(reportId: string): void {
    if (this.currentSession) {
      this.currentSession.reportIds.push(reportId);
    }
  }

  private startAutoBackup(): void {
    this.stopAutoBackup();
    // Auto-backup every 5 minutes (300_000 ms)
    this.backupInterval = setInterval(() => {
      this.triggerBackup();
    }, 300_000);
  }

  private stopAutoBackup(): void {
    if (this.backupInterval) {
      clearInterval(this.backupInterval);
      this.backupInterval = null;
    }
  }

  private async persistSessionMeta(session: AssessmentSession): Promise<void> {
    try {
      const sessionsDir = `${FileSystem.documentDirectory}sessions/`;
      await FileSystem.makeDirectoryAsync(sessionsDir, { intermediates: true });
      const path = `${sessionsDir}${session.id}.json`;
      await FileSystem.writeAsStringAsync(path, JSON.stringify(session));
    } catch (err) {
      console.warn('[Session] Failed to persist session meta:', err);
    }
  }
}

export const sessionService = SessionService.getInstance();
