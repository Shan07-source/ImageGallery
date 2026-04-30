import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../index';

export interface DeviceDetails {
  manufacturer: string;
  model: string;
  osVersion: string;
  appVersion: string;
  batteryLevel: number;
  isCharging: boolean;
  screenWidth: number;
  screenHeight: number;
  deviceId: string;
}

interface DeviceState {
  details: DeviceDetails | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DeviceState = {
  details: null,
  isLoading: false,
  error: null,
};

const deviceSlice = createSlice({
  name: 'device',
  initialState,
  reducers: {
    setDeviceDetails(state, action: PayloadAction<DeviceDetails>) {
      state.details = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setDeviceLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setDeviceError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const { setDeviceDetails, setDeviceLoading, setDeviceError } = deviceSlice.actions;

export const selectDeviceDetails = (state: RootState) => state.device.details;
export const selectDeviceLoading = (state: RootState) => state.device.isLoading;

export default deviceSlice.reducer;
