import { Capacitor } from '@capacitor/core';

export function getDeviceIdFallback(): string {
  return `device-${Capacitor.getPlatform()}`;
}
