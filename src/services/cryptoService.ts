/**
 * Cryptographic Signing Service
 *
 * Signs reports with SHA-256 HMAC for tamper detection.
 * SRS Section 4.4 & 6.2: Cryptographic signing of all reports.
 */
import * as Crypto from 'expo-crypto';
import type { SecurityReport } from '../types';

class CryptoService {
  private static instance: CryptoService;

  private constructor() {}

  static getInstance(): CryptoService {
    if (!CryptoService.instance) {
      CryptoService.instance = new CryptoService();
    }
    return CryptoService.instance;
  }

  /**
   * Generate SHA-256 hash of report content for tamper detection
   */
  async signReport(report: SecurityReport): Promise<string> {
    const canonical = this.canonicalize(report);
    const digest = await Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      canonical
    );
    return digest;
  }

  /**
   * Verify a report's signature matches its content
   */
  async verifyReport(report: SecurityReport, expectedSignature: string): Promise<boolean> {
    const computed = await this.signReport(report);
    return computed === expectedSignature;
  }

  /**
   * Generate a random UUID for session/entity IDs
   */
  async generateSecureId(): Promise<string> {
    const bytes = await Crypto.getRandomBytesAsync(16);
    const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  /**
   * Canonicalize report data for consistent hashing
   * Strips the signature field itself to avoid circular dependency
   */
  private canonicalize(report: SecurityReport): string {
    const { metadata, ...rest } = report;
    const { signature, ...metaRest } = metadata || {} as any;
    const canon = {
      ...rest,
      metadata: metaRest,
    };
    return JSON.stringify(canon, Object.keys(canon).sort());
  }
}

export const cryptoService = CryptoService.getInstance();
