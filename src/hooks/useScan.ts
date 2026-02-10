import { useEffect, useRef, useCallback } from 'react';
import { useAppDispatch } from '../store/hooks';
import {
  startScan,
  completeScan,
  setWifiNetworks,
  addBleDevice,
} from '../store/slices/networkSlice';
import { wifiService } from '../services/wifiService';
import { bleService } from '../services/bleService';
import type { WiFiNetwork, BLEDevice } from '../types';

interface UseScanOptions {
  autoStart?: boolean;
  scanInterval?: number; // ms between WiFi rescans
  bleDuration?: number; // ms for BLE scan
}

interface UseScanReturn {
  startWifiScan: () => Promise<WiFiNetwork[]>;
  startBleScan: () => Promise<void>;
  stopBleScan: () => void;
  isScanning: boolean;
}

export function useScan(options: UseScanOptions = {}): UseScanReturn {
  const { autoStart = false, scanInterval = 10000, bleDuration = 10000 } = options;
  const dispatch = useAppDispatch();
  const intervalRef = useRef<ReturnType<typeof setInterval>>();
  const isScanningRef = useRef(false);

  const startWifiScan = useCallback(async () => {
    dispatch(startScan());
    const networks = await wifiService.scanNetworks();
    dispatch(setWifiNetworks(networks as any));
    dispatch(completeScan());
    return networks;
  }, [dispatch]);

  const startBleScan = useCallback(async () => {
    dispatch(startScan());
    await bleService.startScan((device: BLEDevice) => {
      dispatch(addBleDevice(device as any));
    }, bleDuration);
  }, [dispatch, bleDuration]);

  const stopBleScan = useCallback(() => {
    bleService.stopScan();
  }, []);

  useEffect(() => {
    if (autoStart) {
      startWifiScan();
      intervalRef.current = setInterval(startWifiScan, scanInterval);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      bleService.stopScan();
    };
  }, [autoStart, scanInterval]);

  return {
    startWifiScan,
    startBleScan,
    stopBleScan,
    isScanning: isScanningRef.current,
  };
}
