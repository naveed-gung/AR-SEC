/**
 * Multiplayer / Socket Service
 *
 * Real-time multiplayer security exercises via socket.io.
 * SRS REQ-TRN-011: Red/Blue Team, Scavenger Hunt, Escape Room, CTF.
 */
import { io, Socket } from 'socket.io-client';

export type GameMode = 'red_vs_blue' | 'scavenger_hunt' | 'escape_room' | 'ctf';
export type TeamRole = 'red' | 'blue' | 'observer';

export interface LobbyPlayer {
  id: string;
  name: string;
  team: TeamRole;
  score: number;
  isReady: boolean;
}

export interface Lobby {
  id: string;
  name: string;
  mode: GameMode;
  hostId: string;
  players: LobbyPlayer[];
  maxPlayers: number;
  isStarted: boolean;
  createdAt: number;
}

export interface LeaderboardEntry {
  playerId: string;
  playerName: string;
  score: number;
  team: TeamRole;
  findingsCount: number;
}

type MultiplayerEventMap = {
  lobby_update: (lobby: Lobby) => void;
  game_start: () => void;
  game_end: (leaderboard: LeaderboardEntry[]) => void;
  score_update: (entry: LeaderboardEntry) => void;
  finding_shared: (finding: { playerId: string; findingId: string; title: string }) => void;
  chat_message: (msg: { playerId: string; name: string; text: string }) => void;
  error: (err: string) => void;
};

class MultiplayerService {
  private static instance: MultiplayerService;
  private socket: Socket | null = null;
  private currentLobby: Lobby | null = null;
  private listeners: Partial<{ [K in keyof MultiplayerEventMap]: MultiplayerEventMap[K][] }> = {};

  private constructor() {}

  static getInstance(): MultiplayerService {
    if (!MultiplayerService.instance) {
      MultiplayerService.instance = new MultiplayerService();
    }
    return MultiplayerService.instance;
  }

  /**
   * Connect to multiplayer server
   */
  connect(serverUrl: string, playerName: string): void {
    if (this.socket?.connected) {
      this.disconnect();
    }

    this.socket = io(serverUrl, {
      transports: ['websocket'],
      auth: { playerName },
      reconnection: true,
      reconnectionAttempts: 5,
      timeout: 10000,
    });

    this.socket.on('connect', () => {
      console.log('[MP] Connected to server');
    });

    this.socket.on('disconnect', (reason) => {
      console.log('[MP] Disconnected:', reason);
    });

    this.socket.on('lobby_update', (lobby: Lobby) => {
      this.currentLobby = lobby;
      this.emit('lobby_update', lobby);
    });

    this.socket.on('game_start', () => this.emit('game_start'));
    this.socket.on('game_end', (lb: LeaderboardEntry[]) => this.emit('game_end', lb));
    this.socket.on('score_update', (entry: LeaderboardEntry) => this.emit('score_update', entry));
    this.socket.on('finding_shared', (f: any) => this.emit('finding_shared', f));
    this.socket.on('chat_message', (msg: any) => this.emit('chat_message', msg));
    this.socket.on('error', (err: string) => this.emit('error', err));
  }

  /**
   * Create a new game lobby
   */
  createLobby(name: string, mode: GameMode, maxPlayers: number = 8): void {
    this.socket?.emit('create_lobby', { name, mode, maxPlayers });
  }

  /**
   * Join an existing lobby
   */
  joinLobby(lobbyId: string, team: TeamRole = 'blue'): void {
    this.socket?.emit('join_lobby', { lobbyId, team });
  }

  /**
   * Leave current lobby
   */
  leaveLobby(): void {
    this.socket?.emit('leave_lobby');
    this.currentLobby = null;
  }

  /**
   * Signal ready state
   */
  setReady(ready: boolean): void {
    this.socket?.emit('set_ready', { ready });
  }

  /**
   * Start the game (host only)
   */
  startGame(): void {
    this.socket?.emit('start_game');
  }

  /**
   * Submit a finding during game
   */
  submitFinding(findingId: string, title: string, points: number): void {
    this.socket?.emit('submit_finding', { findingId, title, points });
  }

  /**
   * Send a chat message to lobby
   */
  sendChat(text: string): void {
    this.socket?.emit('chat_message', { text });
  }

  /**
   * Disconnect from server
   */
  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
    this.currentLobby = null;
  }

  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  getLobby(): Lobby | null {
    return this.currentLobby;
  }

  /**
   * Subscribe to events
   */
  on<K extends keyof MultiplayerEventMap>(event: K, handler: MultiplayerEventMap[K]): () => void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    (this.listeners[event] as MultiplayerEventMap[K][]).push(handler);
    return () => {
      const arr = this.listeners[event] as MultiplayerEventMap[K][];
      const idx = arr.indexOf(handler);
      if (idx >= 0) arr.splice(idx, 1);
    };
  }

  private emit<K extends keyof MultiplayerEventMap>(event: K, ...args: any[]): void {
    const fns = this.listeners[event] as ((...a: any[]) => void)[] | undefined;
    fns?.forEach((fn) => fn(...args));
  }
}

export const multiplayerService = MultiplayerService.getInstance();
