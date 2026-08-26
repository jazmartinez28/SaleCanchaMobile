import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useSessionStore } from '@/stores/session';
import { colors } from '@/theme/tokens';
import { NetworkBanner } from '@/components/network-banner';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

/**
 * THESIS: Sale Cancha abre como tablero de partido y rechaza la portada publicitaria.
 * OWN-WORLD: blanco cálido, verde cancha, lima decisivo, bloques editoriales y controles táctiles sobrios.
 * STORY: encontrar horario, reservar y ver el impacto operativo sin perder contexto.
 * FIRST VIEWPORT: saludo compacto, búsqueda dominante y próximos horarios; la acción queda al alcance del pulgar.
 * FORM: candidato 3, tablero de partido; seed 5f3d48f7.
 * FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
 */
export default function RootLayout() {
  const hydrate = useSessionStore((state) => state.hydrate);
  const hydrated = useSessionStore((state) => state.hydrated);
  const queryClient = useMemo(() => new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 }, mutations: { retry: 0 } } }), []);

  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => { if (hydrated) SplashScreen.hideAsync().catch(() => undefined); }, [hydrated]);
  if (!hydrated) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.canvas }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="dark" translucent={Platform.OS === 'android'} />
          <NetworkBanner />
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}>
            <Stack.Screen name="(player)" />
            <Stack.Screen name="venue/[id]" />
            <Stack.Screen name="booking/[courtId]" />
            <Stack.Screen name="auth" options={{ presentation: 'modal' }} />
            <Stack.Screen name="complex" />
          </Stack>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
