import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WifiNetwork, BleDevice, NetworkTopology } from '../../types/network';

interface NetworkSliceState {
  wifiNetworks: WifiNetwork[];
  bleDevices: BleDevice[];
  topology: NetworkTopology | null;
  isScanning: boolean;
  lastScanTimestamp: number;
  connectedSSID: string | null;
  selectedNetworkBSSID: string | null;
  error: string | null;
}

const initialState: NetworkSliceState = {
  wifiNetworks: [],
  bleDevices: [],
  topology: null,
  isScanning: false,
  lastScanTimestamp: 0,
  connectedSSID: null,
  selectedNetworkBSSID: null,
  error: null,
};

const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    startScan(state) {
      state.isScanning = true;
      state.error = null;
    },
    stopScan(state) {
      state.isScanning = false;
    },
    setWifiNetworks(state, action: PayloadAction<WifiNetwork[]>) {
      state.wifiNetworks = action.payload;
      state.lastScanTimestamp = Date.now();
      state.isScanning = false;
    },
    addWifiNetwork(state, action: PayloadAction<WifiNetwork>) {
      const idx = state.wifiNetworks.findIndex(n => n.bssid === action.payload.bssid);
      if (idx >= 0) {
        state.wifiNetworks[idx] = action.payload;
      } else {
        state.wifiNetworks.push(action.payload);
      }
    },
    setBleDevices(state, action: PayloadAction<BleDevice[]>) {
      state.bleDevices = action.payload;
    },
    addBleDevice(state, action: PayloadAction<BleDevice>) {
      const idx = state.bleDevices.findIndex(d => d.id === action.payload.id);
      if (idx >= 0) {
        state.bleDevices[idx] = action.payload;
      } else {
        state.bleDevices.push(action.payload);
      }
    },
    setTopology(state, action: PayloadAction<NetworkTopology>) {
      state.topology = action.payload;
    },
    setConnectedSSID(state, action: PayloadAction<string | null>) {
      state.connectedSSID = action.payload;
    },
    selectNetwork(state, action: PayloadAction<string | null>) {
      state.selectedNetworkBSSID = action.payload;
    },
    setError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.isScanning = false;
    },
    clearNetworkData(state) {
      return initialState;
    },
  },
});

export const {
  startScan,
  stopScan,
  setWifiNetworks,
  addWifiNetwork,
  setBleDevices,
  addBleDevice,
  setTopology,
  setConnectedSSID,
  selectNetwork,
  setError,
  clearNetworkData,
} = networkSlice.actions;

// Aliases used by screens
export const pauseScan = stopScan;
export const resumeScan = startScan;
export const completeScan = stopScan;

export default networkSlice.reducer;
