import { addDays, format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Map, Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VenueCard } from '@/components/venue-card';
import { useMarketplace } from '@/hooks/use-marketplace';
import { colors, radii, spacing } from '@/theme/tokens';

const dates = Array.from({ length: 7 }, (_, index) => addDays(new Date(), index));

export default function SearchScreen() {
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [query, setQuery] = useState('');
  const [type, setType] = useState<string | null>(null);
  const { data, isLoading } = useMarketplace(date);
  const venues = useMemo(() => (data?.venues || []).filter((venue) => {
    const matchesText = `${venue.name} ${venue.zone} ${venue.address}`.toLowerCase().includes(query.toLowerCase());
    const matchesType = !type || venue.fields.some((field) => field.type.toLowerCase().includes(type.toLowerCase()));
    return matchesText && matchesType && venue.fields.some((field) => field.slots.length);
  }), [data, query, type]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}><View><Text style={styles.title}>Buscar cancha</Text><Text style={styles.subtitle}>Disponibilidad y precio final</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Ver mapa" style={styles.mapButton}><Map color={colors.field} size={21} /><Text style={styles.mapText}>Mapa</Text></Pressable></View>
      <View style={styles.searchBox}><SearchIcon color={colors.inkMuted} size={21} /><TextInput value={query} onChangeText={setQuery} placeholder="Localidad o complejo" placeholderTextColor="#718078" style={styles.input} accessibilityLabel="Buscar por localidad o complejo" />{query ? <Pressable onPress={() => setQuery('')} hitSlop={12}><X color={colors.inkMuted} size={20} /></Pressable> : null}</View>
      <FlatList horizontal data={dates} keyExtractor={(item) => format(item, 'yyyy-MM-dd')} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateRail} renderItem={({ item }) => {
        const value = format(item, 'yyyy-MM-dd'); const active = date === value;
        return <Pressable onPress={() => setDate(value)} style={[styles.dateChip, active && styles.dateChipActive]}><Text style={[styles.day, active && styles.dayActive]}>{format(item, 'EEE', { locale: es }).replace('.', '')}</Text><Text style={[styles.dayNumber, active && styles.dayActive]}>{format(item, 'd')}</Text></Pressable>;
      }} />
      <View style={styles.filters}><Pressable onPress={() => setType(type ? null : 'F5')} style={[styles.filter, type && styles.filterActive]}><SlidersHorizontal size={16} color={type ? colors.ink : colors.field} /><Text style={styles.filterText}>{type || 'Tipo de cancha'}</Text></Pressable><Text style={styles.count}>{isLoading ? 'Buscando…' : `${venues.length} complejos`}</Text></View>
      {isLoading ? <View style={styles.loading}><ActivityIndicator color={colors.field} /></View> : <FlatList data={venues} keyExtractor={(item) => item.slug} renderItem={({ item }) => <VenueCard venue={item} />} contentContainerStyle={styles.list} ItemSeparatorComponent={() => <View style={{ height: 18 }} />} ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyTitle}>No encontramos ese horario</Text><Text style={styles.emptyText}>Probá otra fecha o limpiá los filtros.</Text></View>} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas }, header: { paddingHorizontal: spacing.x4, paddingTop: spacing.x2, paddingBottom: spacing.x4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', letterSpacing: -0.8 }, subtitle: { color: colors.inkMuted, marginTop: 3 },
  mapButton: { height: 44, paddingHorizontal: 14, borderRadius: 22, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', gap: 7 }, mapText: { color: colors.field, fontWeight: '800' },
  searchBox: { marginHorizontal: spacing.x4, minHeight: 54, backgroundColor: colors.surface, borderRadius: radii.md, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.x4, gap: spacing.x3 }, input: { flex: 1, color: colors.ink, fontSize: 16, minHeight: 52 },
  dateRail: { paddingHorizontal: spacing.x4, gap: spacing.x2, paddingVertical: spacing.x4 }, dateChip: { width: 54, height: 62, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line }, dateChipActive: { backgroundColor: colors.fieldDark, borderColor: colors.fieldDark }, day: { color: colors.inkMuted, textTransform: 'capitalize', fontSize: 12, fontWeight: '700' }, dayNumber: { color: colors.ink, fontSize: 19, fontWeight: '900', marginTop: 2 }, dayActive: { color: colors.lime },
  filters: { paddingHorizontal: spacing.x4, paddingBottom: spacing.x4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, filter: { height: 40, paddingHorizontal: 13, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line }, filterActive: { backgroundColor: colors.lime, borderColor: colors.lime }, filterText: { color: colors.ink, fontWeight: '700', fontSize: 13 }, count: { color: colors.inkMuted, fontSize: 13 },
  list: { paddingHorizontal: spacing.x4, paddingBottom: 32 }, loading: { flex: 1, alignItems: 'center', justifyContent: 'center' }, empty: { padding: 36, borderRadius: radii.lg, backgroundColor: colors.surface, alignItems: 'center' }, emptyTitle: { color: colors.ink, fontSize: 19, fontWeight: '900' }, emptyText: { color: colors.inkMuted, marginTop: 6 },
});
