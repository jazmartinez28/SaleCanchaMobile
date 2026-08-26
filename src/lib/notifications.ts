import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { api } from './api';

Notifications.setNotificationHandler({ handleNotification: async () => ({ shouldPlaySound: false, shouldSetBadge: true, shouldShowBanner: true, shouldShowList: true }) });

export async function enableNotifications() {
  if (!Device.isDevice || !['ios', 'android'].includes(Platform.OS)) return false;
  const current = await Notifications.getPermissionsAsync();
  const permission = current.status === 'granted' ? current : await Notifications.requestPermissionsAsync();
  if (permission.status !== 'granted') return false;
  if (Platform.OS === 'android') await Notifications.setNotificationChannelAsync('reservations', { name: 'Reservas', importance: Notifications.AndroidImportance.HIGH, vibrationPattern: [0, 180, 100, 180], lightColor: '#B8FA22' });
  const projectId = Constants.expoConfig?.extra?.eas?.projectId || Constants.easConfig?.projectId;
  if (!projectId) return false;
  const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
  await api('/api/mobile/push', { authenticated: true, method: 'POST', body: JSON.stringify({ token, platform: Platform.OS }) });
  return true;
}
