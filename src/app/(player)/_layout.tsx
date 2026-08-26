import { Tabs } from 'expo-router';
import { CalendarDays, CircleUserRound, House, Search } from 'lucide-react-native';

import { colors, type } from '@/theme/tokens';

export default function PlayerTabs() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.field,
      tabBarInactiveTintColor: colors.inkMuted,
      tabBarStyle: { height: 74, paddingTop: 8, paddingBottom: 10, backgroundColor: colors.surface, borderTopColor: colors.line },
      tabBarLabelStyle: { fontFamily: type.medium, fontSize: 11, fontWeight: '700' },
      sceneStyle: { backgroundColor: colors.canvas },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Inicio', tabBarIcon: ({ color, size }) => <House color={color} size={size} strokeWidth={2.2} /> }} />
      <Tabs.Screen name="search" options={{ title: 'Buscar', tabBarIcon: ({ color, size }) => <Search color={color} size={size} strokeWidth={2.2} /> }} />
      <Tabs.Screen name="bookings" options={{ title: 'Reservas', tabBarIcon: ({ color, size }) => <CalendarDays color={color} size={size} strokeWidth={2.2} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: ({ color, size }) => <CircleUserRound color={color} size={size} strokeWidth={2.2} /> }} />
    </Tabs>
  );
}
