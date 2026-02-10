import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuditSession, AuditChecklistItem } from '../../types/audit';
import { ComplianceFramework } from '../../constants/compliance';

interface AuditSliceState {
  currentSession: AuditSession | null;
  pastSessions: AuditSession[];
  selectedFramework: ComplianceFramework;
  isRecording: boolean;
}

const initialState: AuditSliceState = {
  currentSession: null,
  pastSessions: [],
  selectedFramework: ComplianceFramework.NIST,
  isRecording: false,
};

const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {
    startAuditSession(state, action: PayloadAction<AuditSession>) {
      state.currentSession = action.payload;
    },
    updateChecklistItem(state, action: PayloadAction<{ itemId: string; updates: Partial<AuditChecklistItem> }>) {
      if (state.currentSession) {
        const idx = state.currentSession.checklistItems.findIndex(i => i.id === action.payload.itemId);
        if (idx >= 0) {
          state.currentSession.checklistItems[idx] = {
            ...state.currentSession.checklistItems[idx],
            ...action.payload.updates,
          };
        }
      }
    },
    completeAuditSession(state) {
      if (state.currentSession) {
        state.currentSession.status = 'completed';
        state.currentSession.completedAt = Date.now();
        const completed = state.currentSession.checklistItems.filter(i => i.status === 'pass').length;
        const total = state.currentSession.checklistItems.filter(i => i.status !== 'not_applicable').length;
        state.currentSession.overallScore = total > 0 ? Math.round((completed / total) * 100) : 0;
        state.pastSessions.unshift(state.currentSession);
        state.currentSession = null;
      }
    },
    pauseAuditSession(state) {
      if (state.currentSession) {
        state.currentSession.status = 'paused';
      }
    },
    setSelectedFramework(state, action: PayloadAction<ComplianceFramework>) {
      state.selectedFramework = action.payload;
    },
    setRecording(state, action: PayloadAction<boolean>) {
      state.isRecording = action.payload;
    },
    clearCurrentSession(state) {
      state.currentSession = null;
    },
  },
});

export const {
  startAuditSession,
  updateChecklistItem,
  completeAuditSession,
  pauseAuditSession,
  setSelectedFramework,
  setRecording,
  clearCurrentSession,
} = auditSlice.actions;

// Aliases used by guided-audit screen
export const setActiveFramework = setSelectedFramework;
export const toggleChecklistItem = updateChecklistItem;

export default auditSlice.reducer;
