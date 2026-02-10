export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  type: 'vuln_hunt' | 'network_defense' | 'incident_response' | 'physical_security' | 'social_engineering';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // minutes
  maxScore: number;
  isMultiplayer: boolean;
}

export interface TrainingSession {
  id: string;
  moduleId: string;
  startedAt: number;
  completedAt?: number;
  score: number;
  maxScore: number;
  timeElapsed: number;
  findings: string[];
  isCompleted: boolean;
}

export interface MultiplayerLobby {
  id: string;
  hostId: string;
  players: MultiplayerPlayer[];
  moduleId: string;
  mode: 'red_vs_blue' | 'scavenger_hunt' | 'escape_room' | 'ctf';
  status: 'waiting' | 'in_progress' | 'completed';
  maxPlayers: number;
}

export interface MultiplayerPlayer {
  id: string;
  name: string;
  team: 'red' | 'blue' | 'neutral';
  score: number;
  isReady: boolean;
  isConnected: boolean;
}

export interface LeaderboardEntry {
  playerId: string;
  playerName: string;
  score: number;
  moduleId: string;
  completedAt: number;
  rank: number;
}
