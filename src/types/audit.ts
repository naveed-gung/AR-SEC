import { ComplianceControl, ComplianceFramework } from '../constants/compliance';

export interface AuditSession {
  id: string;
  framework: ComplianceFramework;
  startedAt: number;
  completedAt?: number;
  status: 'in_progress' | 'completed' | 'paused';
  checklistItems: AuditChecklistItem[];
  notes: AuditNote[];
  overallScore: number;
}

export interface AuditChecklistItem {
  id: string;
  control: ComplianceControl;
  status: 'pending' | 'pass' | 'fail' | 'not_applicable' | 'in_progress';
  evidence?: {
    photoUri?: string;
    voiceNoteUri?: string;
    textNote?: string;
  };
  completedAt?: number;
  arValidated: boolean;
}

export interface AuditNote {
  id: string;
  text: string;
  position?: { x: number; y: number; z: number };
  timestamp: number;
  type: 'text' | 'voice' | 'photo';
  uri?: string;
}
