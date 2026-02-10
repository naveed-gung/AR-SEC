import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TrainingSession, MultiplayerLobby } from '../../types/training';

interface TrainingSliceState {
  activeSession: TrainingSession | null;
  pastSessions: TrainingSession[];
  lobby: MultiplayerLobby | null;
  selectedModuleId: string | null;
  isConnected: boolean;
}

const initialState: TrainingSliceState = {
  activeSession: null,
  pastSessions: [],
  lobby: null,
  selectedModuleId: null,
  isConnected: false,
};

const trainingSlice = createSlice({
  name: 'training',
  initialState,
  reducers: {
    startTrainingSession(state, action: PayloadAction<TrainingSession>) {
      state.activeSession = action.payload;
    },
    updateScore(state, action: PayloadAction<number>) {
      if (state.activeSession) {
        state.activeSession.score = action.payload;
      }
    },
    addFinding(state, action: PayloadAction<string>) {
      if (state.activeSession) {
        state.activeSession.findings.push(action.payload);
      }
    },
    completeTrainingSession(state) {
      if (state.activeSession) {
        state.activeSession.isCompleted = true;
        state.activeSession.completedAt = Date.now();
        state.pastSessions.unshift(state.activeSession);
        state.activeSession = null;
      }
    },
    joinLobby(state, action: PayloadAction<MultiplayerLobby>) {
      state.lobby = action.payload;
      state.isConnected = true;
    },
    leaveLobby(state) {
      state.lobby = null;
      state.isConnected = false;
    },
    selectModule(state, action: PayloadAction<string | null>) {
      state.selectedModuleId = action.payload;
    },
    clearTrainingData(state) {
      return initialState;
    },
  },
});

export const {
  startTrainingSession,
  updateScore,
  addFinding,
  completeTrainingSession,
  joinLobby,
  leaveLobby,
  selectModule,
  clearTrainingData,
} = trainingSlice.actions;

export default trainingSlice.reducer;
