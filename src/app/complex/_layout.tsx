import { Tabs } from 'expo-router';
import { BarChart3, CalendarDays, Settings2, UsersRound } from 'lucide-react-native';
import { colors } from '@/theme/tokens';

export default function ComplexTabs() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.field, tabBarInactiveTintColor: colors.inkMuted, tabBarStyle: { height: 74, paddingTop: 8, paddingBottom: 10, backgroundColor: colors.surface, borderTopColor: colors.line }, tabBarLabelStyle: { fontSize: 11, fontWeight: '700' }, sceneStyle: { backgroundColor: colors.canvas } }}>
    <Tabs.Screen name="index" options={{ title: 'Agenda', tabBarIcon: ({ color, size }) => <CalendarDays color={color} size={size} /> }} />
    <Tabs.Screen name="reservations" options={{ title: 'Reservas', tabBarIcon: ({ color, size }) => <UsersRound color={color} size={size} /> }} />
    <Tabs.Screen name="reports" options={{ title: 'Reportes', tabBarIcon: ({ color, size }) => <BarChart3 color={color} size={size} /> }} />
    <Tabs.Screen name="settings" options={{ title: 'Gestión', tabBarIcon: ({ color, size }) => <Settings2 color={color} size={size} /> }} />
  </Tabs>;
}
