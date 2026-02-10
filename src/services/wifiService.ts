/**
 * WiFi Scanner Service
 *
 * Wraps react-native-wifi-reborn for WiFi network discovery.
 * Requires location permissions on both platforms.
 */
import { Platform, PermissionsAndroid } from 'react-native';
import { EncryptionType } from '../constants/security';
import type { WiFiNetwork } from '../types';

// Dynamic import to avoid crash on iOS simulator / dev without native module
let WifiManager: any = null;
try {
  WifiManager = require('react-native-wifi-reborn').default;
} catch {
  console.warn('[WifiService] react-native-wifi-reborn not available');
}

export class WifiService {
  private static instance: WifiService;

  static getInstance(): WifiService {
    if (!WifiService.instance) {
      WifiService.instance = new WifiService();
    }
    return WifiService.instance;
  }

  async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'AR-SEC Location Permission',
            message: 'AR-SEC needs location access to scan WiFi networks.',
            buttonPositive: 'Grant',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch {
        return false;
      }
    }
    return true; // iOS handles via Info.plist
  }

  async scanNetworks(): Promise<WiFiNetwork[]> {
    if (!WifiManager) {
      return this.getMockNetworks();
    }

    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        throw new Error('Location permission denied');
      }

      const networks = await WifiManager.loadWifiList();
      return networks.map((n: any) => this.mapNetwork(n));
    } catch (error) {
      console.warn('[WifiService] Scan failed, using mock data:', error);
      return this.getMockNetworks();
    }
  }

  async getCurrentConnection(): Promise<string | null> {
    if (!WifiManager) return 'MockNetwork-5G';
    try {
      return await WifiManager.getCurrentWifiSSID();
    } catch {
      return null;
    }
  }

  private mapNetwork(raw: any): WiFiNetwork {
    return {
      ssid: raw.SSID || 'Hidden',
      bssid: raw.BSSID || '00:00:00:00:00:00',
      signalStrength: raw.level || raw.RSSI || -80,
      signal: raw.level || raw.RSSI || -80,
      signalLevel: this.signalToLevel(raw.level || raw.RSSI || -80),
      frequency: raw.frequency || 2437,
      channel: this.frequencyToChannel(raw.frequency || 2437),
      encryption: this.detectSecurity(raw),
      security: this.detectSecurity(raw),
      isHidden: !raw.SSID,
      isAuthorized: false,
      isRogueAP: false,
      firstSeen: Date.now(),
      lastSeen: Date.now(),
    };
  }

  private signalToLevel(signal: number): 'strong' | 'medium' | 'weak' {
    if (signal > -50) return 'strong';
    if (signal > -70) return 'medium';
    return 'weak';
  }

  private detectSecurity(network: any): EncryptionType {
    const caps = network.capabilities || '';
    if (caps.includes('WPA3')) return EncryptionType.WPA3;
    if (caps.includes('WPA2')) return EncryptionType.WPA2;
    if (caps.includes('WPA')) return EncryptionType.WPA;
    if (caps.includes('WEP')) return EncryptionType.WEP;
    return EncryptionType.OPEN;
  }

  private frequencyToChannel(freq: number): number {
    if (freq >= 2412 && freq <= 2484) {
      return Math.round((freq - 2412) / 5) + 1;
    }
    if (freq >= 5170 && freq <= 5825) {
      return Math.round((freq - 5170) / 5) + 34;
    }
    return 0;
  }

  private getMockNetworks(): WiFiNetwork[] {
    return [
      { ssid: 'CorpNet-5G', bssid: 'AA:BB:CC:DD:EE:01', signal: -45, frequency: 5180, security: EncryptionType.WPA3, channel: 36, isConnected: true } as any,
      { ssid: 'IoT-Network', bssid: 'AA:BB:CC:DD:EE:02', signal: -62, frequency: 2437, security: EncryptionType.WPA2, channel: 6, isConnected: false } as any,
      { ssid: 'Guest-Open', bssid: 'AA:BB:CC:DD:EE:03', signal: -55, frequency: 2462, security: EncryptionType.OPEN, channel: 11, isConnected: false } as any,
      { ssid: 'Printer-Net', bssid: 'AA:BB:CC:DD:EE:04', signal: -78, frequency: 2412, security: EncryptionType.WEP, channel: 1, isConnected: false } as any,
    ];
  }
}

export const wifiService = WifiService.getInstance();
