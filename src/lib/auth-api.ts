import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { api } from './api';
import type { SessionUser } from '@/stores/session';

export type AuthResponse = { user: SessionUser; accessToken: string; refreshToken: string; accessExpiresIn: number; refreshExpiresAt: string };
const metadata = { platform: Platform.OS === 'ios' ? 'ios' as const : 'android' as const, deviceName: Device.deviceName || `${Platform.OS} device` };

export function loginMobile(identifier: string, password: string, audience: 'player' | 'complex') {
  return api<AuthResponse>('/api/mobile/auth/login', { method: 'POST', body: JSON.stringify({ identifier, password, audience, ...metadata }) });
}
export function sendRegistrationCode(email: string, firstName: string) {
  return api<{ ok: true; target: string; message: string }>('/api/auth/register/send-code', { method: 'POST', body: JSON.stringify({ email, firstName }) });
}
export function registerMobile(input: { firstName: string; lastName: string; email: string; phone: string; password: string; code: string }) {
  return api<AuthResponse>('/api/mobile/auth/register', { method: 'POST', body: JSON.stringify({ ...input, ...metadata }) });
}
