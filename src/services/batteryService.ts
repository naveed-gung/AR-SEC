/**
 * Battery Management Service
 *
 * Monitors device battery level and adapts AR-SEC behavior:
 * - Normal mode: Full AR + scanning
 * - Low power (<20%): Reduced AR quality, longer scan intervals
 * - Critical (<10%): AR disabled, minimal scanning, auto-save
 */
import * as Battery from 'expo-battery';
import { Config } from '../constants/config';

export type PowerMode = 'normal' | 'low' | 'critical';

export interface BatteryState {
  level: number; // 0-1
  isCharging: boolean;
  powerMode: PowerMode;
}

type BatteryListener = (state: BatteryState) => void;

class BatteryManagementService {
  private static instance: BatteryManagementService;
  private listeners: BatteryListener[] = [];
  private currentState: BatteryState = { level: 1, isCharging: false, powerMode: 'normal' };
  private levelSubscription: any = null;
  private stateSubscription: any = null;

  private constructor() {}

  static getInstance(): BatteryManagementService {
    if (!BatteryManagementService.instance) {
      BatteryManagementService.instance = new BatteryManagementService();
    }
    return BatteryManagementService.instance;
  }

  async start(): Promise<void> {
    try {
      // Initial read
      const level = await Battery.getBatteryLevelAsync();
      const state = await Battery.getBatteryStateAsync();
      this.updateState(level, state === Battery.BatteryState.CHARGING || state === Battery.BatteryState.FULL);

      // Watch for changes
      this.levelSubscription = Battery.addBatteryLevelListener(({ batteryLevel }) => {
        this.updateState(batteryLevel, this.currentState.isCharging);
      });

      this.stateSubscription = Battery.addBatteryStateListener(({ batteryState }) => {
        const isCharging = batteryState === Battery.BatteryState.CHARGING || batteryState === Battery.BatteryState.FULL;
        this.updateState(this.currentState.level, isCharging);
      });
    } catch (err) {
      // Battery API may not be available in Expo Go / simulator
      console.warn('[Battery] Monitoring unavailable:', err);
    }
  }

  stop(): void {
    this.levelSubscription?.remove();
    this.stateSubscription?.remove();
    this.levelSubscription = null;
    this.stateSubscription = null;
  }

  private updateState(level: number, isCharging: boolean): void {
    const percent = Math.round(level * 100);
    let powerMode: PowerMode = 'normal';

    if (!isCharging) {
      if (percent <= Config.CRITICAL_POWER_THRESHOLD) {
        powerMode = 'critical';
      } else if (percent <= Config.LOW_POWER_THRESHOLD) {
        powerMode = 'low';
      }
    }

    const newState: BatteryState = { level, isCharging, powerMode };
    const changed = this.currentState.powerMode !== powerMode;
    this.currentState = newState;

    if (changed || Math.abs(level - this.currentState.level) > 0.01) {
      this.notifyListeners();
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach((fn) => fn(this.currentState));
  }

  subscribe(listener: BatteryListener): () => void {
    this.listeners.push(listener);
    // Immediately notify with current state
    listener(this.currentState);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  getState(): BatteryState {
    return this.currentState;
  }

  /**
   * Recommended AR quality based on power mode
   */
  getRecommendedQuality(): 'low' | 'medium' | 'high' {
    switch (this.currentState.powerMode) {
      case 'critical': return 'low';
      case 'low': return 'medium';
      default: return 'high';
    }
  }

  /**
   * Recommended scan interval based on power mode
   */
  getRecommendedScanInterval(): number {
    switch (this.currentState.powerMode) {
      case 'critical': return 120_000; // 2 minutes
      case 'low': return 60_000; // 1 minute
      default: return Config.WIFI_SCAN_INTERVAL; // 30 seconds
    }
  }

  /**
   * Whether AR mode should be available
   */
  isARAvailable(): boolean {
    return this.currentState.powerMode !== 'critical';
  }
}

export const batteryService = BatteryManagementService.getInstance();
