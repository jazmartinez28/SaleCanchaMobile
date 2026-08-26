import NetInfo from '@react-native-community/netinfo';
import { WifiOff } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/theme/tokens';

export function NetworkBanner() {
  const [offline, setOffline] = useState(false);
  useEffect(() => NetInfo.addEventListener((state) => setOffline(state.isConnected === false)), []);
  if (!offline) return null;
  return <View accessibilityRole="alert" style={styles.banner}><WifiOff color={colors.surface} size={16} /><Text style={styles.text}>Sin conexión. Mostramos la última información disponible.</Text></View>;
}
const styles = StyleSheet.create({ banner: { minHeight: 36, paddingHorizontal: spacing.x4, backgroundColor: colors.warning, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.x2 }, text: { color: colors.surface, fontSize: 12, fontWeight: '700' } });
