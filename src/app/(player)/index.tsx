import { useRouter } from 'expo-router';
import { ArrowRight, LocateFixed, Search, SlidersHorizontal } from 'lucide-react-native';
import { useMemo } from 'react';
import { ActivityIndicator, FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/brand-mark';
import { PressableScale } from '@/components/pressable-scale';
import { VenueCard } from '@/components/venue-card';
import { useMarketplace } from '@/hooks/use-marketplace';
import { useSessionStore } from '@/stores/session';
import { colors, radii, spacing, type } from '@/theme/tokens';

export default function PlayerHome() {
  const router = useRouter();
  const user = useSessionStore((state) => state.user);
  const { data, isLoading, error, refetch } = useMarketplace();
  const venues = useMemo(() => (data?.venues || []).filter((venue) => venue.fields.some((field) => field.slots.length)).slice(0, 8), [data]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <BrandMark compact />
          <PressableScale accessibilityRole="button" onPress={() => router.push('/(player)/profile')} style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name?.[0]?.toUpperCase() || 'L'}</Text>
          </PressableScale>
        </View>

        <View style={styles.intro}>
          <Text style={styles.greeting}>{user ? `Hola, ${user.name.split(' ')[0]}` : 'Tu próximo partido'}</Text>
          <Text style={styles.title}>Encontrá cancha. Cerrá el partido.</Text>
        </View>

        <PressableScale accessibilityRole="button" onPress={() => router.push('/(player)/search')} style={styles.searchBoard}>
          <View style={styles.searchTop}>
            <Search size={24} color={colors.ink} strokeWidth={2.3} />
            <View style={styles.searchCopy}><Text style={styles.searchTitle}>Buscar disponibilidad</Text><Text style={styles.searchSubtitle}>Zona, fecha, hora y tipo de cancha</Text></View>
            <ArrowRight size={22} color={colors.ink} />
          </View>
          <View style={styles.quickFilters}>
            <View style={styles.quickChip}><LocateFixed size={15} color={colors.field} /><Text style={styles.quickText}>Cerca tuyo</Text></View>
            <View style={styles.quickChip}><Text style={styles.ball}>F5</Text><Text style={styles.quickText}>Fútbol 5</Text></View>
            <View style={styles.quickChip}><SlidersHorizontal size={15} color={colors.field} /><Text style={styles.quickText}>Más filtros</Text></View>
          </View>
        </PressableScale>

        <View style={styles.flowBand}>
          {['Buscá', 'Elegí', 'Reservá'].map((label, index) => (
            <View key={label} style={styles.flowStep}><Text style={styles.flowNumber}>{index + 1}</Text><Text style={styles.flowLabel}>{label}</Text></View>
          ))}
        </View>

        <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Para jugar hoy</Text><PressableScale onPress={() => router.push('/(player)/search')}><Text style={styles.link}>Ver todos</Text></PressableScale></View>
        {isLoading ? <View style={styles.state}><ActivityIndicator color={colors.field} /><Text style={styles.stateText}>Buscando horarios reales…</Text></View> : error ? (
          <PressableScale onPress={() => refetch()} style={styles.errorState}><Text style={styles.errorTitle}>No pudimos traer los horarios</Text><Text style={styles.stateText}>Tocá para intentar de nuevo.</Text></PressableScale>
        ) : (
          <FlatList horizontal data={venues} keyExtractor={(item) => item.slug} renderItem={({ item }) => <VenueCard venue={item} compact />} contentContainerStyle={styles.rail} ItemSeparatorComponent={() => <View style={{ width: 14 }} />} showsHorizontalScrollIndicator={false} scrollEnabled nestedScrollEnabled />
        )}

        <View style={styles.ownerCallout}>
          <View style={{ flex: 1 }}><Text style={styles.ownerTitle}>¿Gestionás un complejo?</Text><Text style={styles.ownerText}>Abrí la agenda, reservas y cobros desde esta misma app.</Text></View>
          <PressableScale onPress={() => router.push('/complex/index')} style={styles.ownerButton}><ArrowRight color={colors.lime} size={22} /></PressableScale>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas }, page: { paddingBottom: 36, gap: spacing.x5 },
  header: { paddingHorizontal: spacing.x4, paddingTop: spacing.x2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.fieldDark, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: colors.lime, fontWeight: '900' },
  intro: { paddingHorizontal: spacing.x4, gap: 5 }, greeting: { color: colors.field, fontSize: 15, fontWeight: '800' },
  title: { color: colors.ink, fontFamily: type.medium, fontSize: 36, lineHeight: 38, letterSpacing: -1.1, fontWeight: '900', maxWidth: 340 },
  searchBoard: { marginHorizontal: spacing.x4, padding: spacing.x4, borderRadius: radii.xl, backgroundColor: colors.lime, gap: spacing.x4 },
  searchTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.x3 }, searchCopy: { flex: 1, gap: 2 }, searchTitle: { color: colors.ink, fontSize: 17, fontWeight: '900' }, searchSubtitle: { color: '#334128', fontSize: 12 },
  quickFilters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.x2 }, quickChip: { minHeight: 38, paddingHorizontal: 11, flexDirection: 'row', gap: 6, alignItems: 'center', borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.72)' }, quickText: { color: colors.ink, fontSize: 12, fontWeight: '700' }, ball: { color: colors.field, fontSize: 11, fontWeight: '900' },
  flowBand: { marginHorizontal: spacing.x4, borderRadius: radii.lg, backgroundColor: colors.fieldDark, flexDirection: 'row', padding: spacing.x3 }, flowStep: { flex: 1, alignItems: 'center', gap: 4 }, flowNumber: { color: colors.lime, fontFamily: type.mono, fontWeight: '800' }, flowLabel: { color: colors.surface, fontSize: 12, fontWeight: '700' },
  sectionHead: { paddingHorizontal: spacing.x4, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, sectionTitle: { color: colors.ink, fontSize: 23, fontWeight: '900', letterSpacing: -0.5 }, link: { color: colors.field, fontSize: 14, fontWeight: '800', padding: 10 },
  rail: { paddingHorizontal: spacing.x4, paddingBottom: 18 }, state: { marginHorizontal: spacing.x4, height: 220, alignItems: 'center', justifyContent: 'center', gap: spacing.x3, backgroundColor: colors.surface, borderRadius: radii.lg }, stateText: { color: colors.inkMuted, textAlign: 'center' },
  errorState: { marginHorizontal: spacing.x4, padding: spacing.x5, backgroundColor: '#FFF4EF', borderRadius: radii.lg }, errorTitle: { color: colors.danger, fontWeight: '800', textAlign: 'center', marginBottom: 6 },
  ownerCallout: { marginHorizontal: spacing.x4, padding: spacing.x5, borderRadius: radii.lg, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', gap: spacing.x4, borderWidth: 1, borderColor: colors.line }, ownerTitle: { color: colors.ink, fontSize: 18, fontWeight: '900' }, ownerText: { color: colors.inkMuted, lineHeight: 20, marginTop: 5 }, ownerButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.fieldDark, alignItems: 'center', justifyContent: 'center' },
});
