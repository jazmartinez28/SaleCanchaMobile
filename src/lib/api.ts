import { Platform } from 'react-native';
import { deleteSecure, getSecure, setSecure } from './secure-storage';

export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://salecancha.vercel.app';
type ApiOptions = RequestInit & { authenticated?: boolean };

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const token = options.authenticated ? await getSecure('sale-cancha-access') : null;
  let response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-Sale-Cancha-Client': `mobile-${Platform.OS}`, ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
  });
  if (response.status === 401 && options.authenticated) {
    const refreshToken = await getSecure('sale-cancha-refresh');
    if (refreshToken) {
      const refreshed = await fetch(`${API_URL}/api/mobile/auth/refresh`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refreshToken }) });
      if (refreshed.ok) {
        const next = await refreshed.json();
        await Promise.all([setSecure('sale-cancha-access', next.accessToken), setSecure('sale-cancha-refresh', next.refreshToken)]);
        response = await fetch(`${API_URL}${path}`, { ...options, headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-Sale-Cancha-Client': `mobile-${Platform.OS}`, Authorization: `Bearer ${next.accessToken}`, ...options.headers } });
      } else {
        await Promise.all([deleteSecure('sale-cancha-access'), deleteSecure('sale-cancha-refresh'), deleteSecure('sale-cancha-user')]);
      }
    }
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.error || body?.message || 'No pudimos completar la operación.');
  return body as T;
}

export function imageUrl(path?: string) {
  if (!path) return undefined;
  return path.startsWith('http') ? path : `${API_URL}${path}`;
}
