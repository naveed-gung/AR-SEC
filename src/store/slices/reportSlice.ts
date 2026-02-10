import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SecurityReport, SecurityFinding, ExportFormat } from '../../types/report';

interface ReportSliceState {
  reports: SecurityReport[];
  currentDraftId: string | null;
  isGenerating: boolean;
  exportFormat: ExportFormat;
  error: string | null;
}

const initialState: ReportSliceState = {
  reports: [],
  currentDraftId: null,
  isGenerating: false,
  exportFormat: 'pdf',
  error: null,
};

const reportSlice = createSlice({
  name: 'report',
  initialState,
  reducers: {
    addReport(state, action: PayloadAction<SecurityReport>) {
      state.reports.unshift(action.payload);
    },
    updateReport(state, action: PayloadAction<{ id: string; updates: Partial<SecurityReport> }>) {
      const idx = state.reports.findIndex(r => r.id === action.payload.id);
      if (idx >= 0) {
        state.reports[idx] = { ...state.reports[idx], ...action.payload.updates };
      }
    },
    deleteReport(state, action: PayloadAction<string>) {
      state.reports = state.reports.filter(r => r.id !== action.payload);
    },
    addFinding(state, action: PayloadAction<{ reportId: string; finding: SecurityFinding }>) {
      const report = state.reports.find(r => r.id === action.payload.reportId);
      if (report) {
        report.findings.push(action.payload.finding);
      }
    },
    setCurrentDraft(state, action: PayloadAction<string | null>) {
      state.currentDraftId = action.payload;
    },
    startGenerating(state) {
      state.isGenerating = true;
      state.error = null;
    },
    finishGenerating(state) {
      state.isGenerating = false;
    },
    setExportFormat(state, action: PayloadAction<ExportFormat>) {
      state.exportFormat = action.payload;
    },
    setError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.isGenerating = false;
    },
    clearReports(state) {
      return initialState;
    },
  },
});

export const {
  addReport,
  updateReport,
  deleteReport,
  addFinding,
  setCurrentDraft,
  startGenerating,
  finishGenerating,
  setExportFormat,
  setError,
  clearReports,
} = reportSlice.actions;

export default reportSlice.reducer;
