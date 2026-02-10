/**
 * BLE Scanner Service
 *
 * Wraps react-native-ble-plx for Bluetooth Low Energy device discovery.
 * Requires BLE permissions on both platforms.
 */
import { Platform, PermissionsAndroid } from 'react-native';
import type { BLEDevice } from '../types';

let BleModule: any = null;
try {
  const ble = require('react-native-ble-plx');
  BleModule = new ble.BleManager();
} catch {
  console.warn('[BleService] react-native-ble-plx not available');
}

export class BleService {
  private static instance: BleService;
  private scanning = false;
  private devices: Map<string, BLEDevice> = new Map();

  static getInstance(): BleService {
    if (!BleService.instance) {
      BleService.instance = new BleService();
    }
    return BleService.instance;
  }

  async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'android') {
      try {
        const results = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ]);
        return Object.values(results).every(
          (r) => r === PermissionsAndroid.RESULTS.GRANTED
        );
      } catch {
        return false;
      }
    }
    return true;
  }

  async startScan(
    onDeviceFound: (device: BLEDevice) => void,
    duration: number = 10000
  ): Promise<void> {
    if (!BleModule) {
      // Provide mock devices progressively
      this.provideMockDevices(onDeviceFound);
      return;
    }

    const hasPermission = await this.requestPermissions();
    if (!hasPermission) {
      throw new Error('BLE permissions denied');
    }

    this.scanning = true;
    this.devices.clear();

    BleModule.startDeviceScan(null, null, (error: any, device: any) => {
      if (error || !device) return;

      const bleDevice: BLEDevice = {
        id: device.id,
        name: device.name || device.localName || 'Unknown',
        rssi: device.rssi || -100,
        manufacturerData: device.manufacturerData,
        serviceUUIDs: device.serviceUUIDs || [],
        isConnectable: device.isConnectable ?? false,
        lastSeen: Date.now(),
      };

      if (!this.devices.has(device.id)) {
        this.devices.set(device.id, bleDevice);
        onDeviceFound(bleDevice);
      }
    });

    // Auto-stop after duration
    setTimeout(() => this.stopScan(), duration);
  }

  stopScan(): void {
    this.scanning = false;
    if (BleModule) {
      try {
        BleModule.stopDeviceScan();
      } catch {}
    }
  }

  isScanning(): boolean {
    return this.scanning;
  }

  getDiscoveredDevices(): BLEDevice[] {
    return Array.from(this.devices.values());
  }

  private provideMockDevices(onDeviceFound: (device: BLEDevice) => void) {
    const mocks: BLEDevice[] = [
      { id: 'ble-001', name: 'Smart Lock v2', rssi: -40, serviceUUIDs: ['0x180A'], isConnectable: true, lastSeen: Date.now() },
      { id: 'ble-002', name: 'Temp Sensor', rssi: -65, serviceUUIDs: ['0x181A'], isConnectable: false, lastSeen: Date.now() },
      { id: 'ble-003', name: 'Unknown Device', rssi: -50, serviceUUIDs: [], isConnectable: true, lastSeen: Date.now() },
      { id: 'ble-004', name: 'Fitness Band', rssi: -72, serviceUUIDs: ['0x180D'], isConnectable: true, lastSeen: Date.now() },
      { id: 'ble-005', name: 'BLE Beacon', rssi: -85, serviceUUIDs: ['0xFE9F'], isConnectable: false, lastSeen: Date.now() },
    ];

    this.scanning = true;
    mocks.forEach((device, i) => {
      setTimeout(() => {
        if (this.scanning) {
          this.devices.set(device.id, device);
          onDeviceFound(device);
        }
      }, 1000 + i * 800);
    });

    setTimeout(() => {
      this.scanning = false;
    }, 6000);
  }
}

export const bleService = BleService.getInstance();
