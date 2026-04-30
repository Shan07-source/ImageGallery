import { NativeModules, Platform } from 'react-native';
import type { DeviceDetails } from '@store/slices/deviceSlice';

interface DeviceDetailsNativeModule {
  getDeviceDetails(): Promise<DeviceDetails>;
}

const { DeviceDetails: NativeDeviceDetails } = NativeModules as {
  DeviceDetails?: DeviceDetailsNativeModule;
};

const iosFallback: DeviceDetails = {
  manufacturer: 'Apple',
  model: Platform.select({ ios: 'iPhone', default: 'Unknown' }),
  osVersion: `iOS ${Platform.Version}`,
  appVersion: '1.0.0',
  batteryLevel: -1,
  isCharging: false,
  screenWidth: 390,
  screenHeight: 844,
  deviceId: 'ios-device',
};

export const DeviceDetailsModule = {
  async getDeviceDetails(): Promise<DeviceDetails> {
    // If native module exists (Android OR iOS)
    if (NativeDeviceDetails?.getDeviceDetails) {
      try {
        return await NativeDeviceDetails.getDeviceDetails();
      } catch (error) {
        console.warn(
          '[DeviceDetailsModule] Native call failed, falling back:',
          error,
        );
      }
    }

    // Fallback (iOS / Expo / not linked)
    return iosFallback;
  },
};
