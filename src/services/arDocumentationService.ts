/**
 * AR Documentation Service
 *
 * SRS REQ-DOC-008: AR-Assisted Documentation
 * Provides spatial notes, voice notes, comparison mode, AR ruler,
 * and automatic redaction capabilities.
 */

export interface SpatialNote {
  id: string;
  position: { x: number; y: number; z: number };
  text: string;
  voiceNoteUri?: string;
  photoUri?: string;
  timestamp: number;
  sessionId: string;
  tags: string[];
}

export interface ARMeasurement {
  id: string;
  startPoint: { x: number; y: number; z: number };
  endPoint: { x: number; y: number; z: number };
  distanceMeters: number;
  label: string;
  timestamp: number;
}

export interface ComparisonSnapshot {
  id: string;
  label: string;
  photoUri: string;
  findings: string[];
  timestamp: number;
  metadata: Record<string, unknown>;
}

export interface RedactionRegion {
  type: 'face' | 'screen' | 'document' | 'badge' | 'custom';
  bounds: { x: number; y: number; width: number; height: number };
  confidence: number;
}

class ARDocumentationService {
  private static instance: ARDocumentationService;
  private spatialNotes: SpatialNote[] = [];
  private measurements: ARMeasurement[] = [];
  private comparisons: ComparisonSnapshot[] = [];
  private redactionEnabled = true;

  static getInstance(): ARDocumentationService {
    if (!ARDocumentationService.instance) {
      ARDocumentationService.instance = new ARDocumentationService();
    }
    return ARDocumentationService.instance;
  }

  // ── Spatial Notes ──────────────────────────────────────────────────

  /**
   * Place a text/voice note at a 3D position in the AR scene.
   */
  addSpatialNote(
    position: { x: number; y: number; z: number },
    text: string,
    sessionId: string,
    options?: { voiceNoteUri?: string; photoUri?: string; tags?: string[] }
  ): SpatialNote {
    const note: SpatialNote = {
      id: `note-${Date.now()}-${this.spatialNotes.length}`,
      position,
      text,
      voiceNoteUri: options?.voiceNoteUri,
      photoUri: options?.photoUri,
      timestamp: Date.now(),
      sessionId,
      tags: options?.tags ?? [],
    };
    this.spatialNotes.push(note);
    return note;
  }

  getSpatialNotes(sessionId?: string): SpatialNote[] {
    if (sessionId) {
      return this.spatialNotes.filter((n) => n.sessionId === sessionId);
    }
    return [...this.spatialNotes];
  }

  removeSpatialNote(id: string): void {
    this.spatialNotes = this.spatialNotes.filter((n) => n.id !== id);
  }

  // ── AR Ruler / Measurements ────────────────────────────────────────

  /**
   * Record a measurement between two 3D points.
   */
  addMeasurement(
    startPoint: { x: number; y: number; z: number },
    endPoint: { x: number; y: number; z: number },
    label: string
  ): ARMeasurement {
    const dx = endPoint.x - startPoint.x;
    const dy = endPoint.y - startPoint.y;
    const dz = endPoint.z - startPoint.z;
    const distanceMeters = Math.sqrt(dx * dx + dy * dy + dz * dz);

    const measurement: ARMeasurement = {
      id: `measure-${Date.now()}`,
      startPoint,
      endPoint,
      distanceMeters,
      label,
      timestamp: Date.now(),
    };
    this.measurements.push(measurement);
    return measurement;
  }

  getMeasurements(): ARMeasurement[] {
    return [...this.measurements];
  }

  removeMeasurement(id: string): void {
    this.measurements = this.measurements.filter((m) => m.id !== id);
  }

  // ── Comparison Mode ────────────────────────────────────────────────

  /**
   * Save a snapshot for before/after comparison.
   */
  addComparisonSnapshot(
    label: string,
    photoUri: string,
    findings: string[],
    metadata?: Record<string, unknown>
  ): ComparisonSnapshot {
    const snapshot: ComparisonSnapshot = {
      id: `compare-${Date.now()}`,
      label,
      photoUri,
      findings,
      timestamp: Date.now(),
      metadata: metadata ?? {},
    };
    this.comparisons.push(snapshot);
    return snapshot;
  }

  getComparisonSnapshots(): ComparisonSnapshot[] {
    return [...this.comparisons];
  }

  /**
   * Generate a comparison summary between two snapshots.
   */
  compareSnapshots(
    beforeId: string,
    afterId: string
  ): {
    added: string[];
    removed: string[];
    unchanged: string[];
  } | null {
    const before = this.comparisons.find((c) => c.id === beforeId);
    const after = this.comparisons.find((c) => c.id === afterId);
    if (!before || !after) return null;

    const added = after.findings.filter((f) => !before.findings.includes(f));
    const removed = before.findings.filter((f) => !after.findings.includes(f));
    const unchanged = before.findings.filter((f) => after.findings.includes(f));

    return { added, removed, unchanged };
  }

  // ── Automatic Redaction (Section 6.2) ──────────────────────────────

  /**
   * Detect regions to redact in a frame (faces, screens, documents).
   * In production, uses ML Kit face detection + custom model.
   */
  async detectRedactionRegions(
    _frameBase64?: string
  ): Promise<RedactionRegion[]> {
    if (!this.redactionEnabled) return [];

    // In production:
    // const faces = await MLKit.face.detect(frame);
    // const screens = await customModel.detectScreens(frame);
    // const docs = await customModel.detectDocuments(frame);

    // Simulated: return probable regions
    const regions: RedactionRegion[] = [];
    if (Math.random() < 0.3) {
      regions.push({
        type: 'face',
        bounds: {
          x: 0.3 + Math.random() * 0.3,
          y: 0.1 + Math.random() * 0.2,
          width: 0.1,
          height: 0.12,
        },
        confidence: 0.85 + Math.random() * 0.1,
      });
    }
    if (Math.random() < 0.2) {
      regions.push({
        type: 'screen',
        bounds: {
          x: 0.2 + Math.random() * 0.4,
          y: 0.2 + Math.random() * 0.3,
          width: 0.2,
          height: 0.15,
        },
        confidence: 0.75 + Math.random() * 0.15,
      });
    }
    return regions;
  }

  setRedactionEnabled(enabled: boolean): void {
    this.redactionEnabled = enabled;
  }

  isRedactionEnabled(): boolean {
    return this.redactionEnabled;
  }

  // ── Cleanup ────────────────────────────────────────────────────────

  clearSession(): void {
    this.spatialNotes = [];
    this.measurements = [];
    this.comparisons = [];
  }
}

export const arDocumentationService = ARDocumentationService.getInstance();
