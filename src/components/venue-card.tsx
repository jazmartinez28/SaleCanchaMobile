import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Clock3, MapPin, Star } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { imageUrl } from '@/lib/api';
import { colors, radii, shadow, spacing, type } from '@/theme/tokens';
import type { Venue } from '@/types/marketplace';
import { PressableScale } from './pressable-scale';

export function VenueCard({ venue, compact = false }: { venue: Venue; compact?: boolean }) {
  const slots = venue.fields.flatMap((field) => field.slots.map((slot) => ({ ...slot, field: field.name })));
  const firstPrice = slots.length ? Math.min(...slots.map((slot) => slot.price)) : null;
  return (
    <PressableScale accessibilityRole="button" accessibilityLabel={`Ver horarios de ${venue.name}`} onPress={() => router.push(`/venue/${venue.slug}`)} style={[styles.card, compact && styles.compactCard]}>
      <Image source={{ uri: imageUrl(venue.image) }} alt={`Cancha de ${venue.name}`} accessibilityLabel={`Cancha de ${venue.name}`} style={[styles.photo, compact && styles.compactPhoto]} contentFit="cover" transition={220} />
      <View style={styles.content}>
        <View style={styles.topline}>
          <Text numberOfLines={1} style={styles.name}>{venue.name}</Text>
          <View style={styles.rating}><Star size={14} color={colors.field} fill={colors.lime} /><Text style={styles.ratingText}>{venue.rating}</Text></View>
        </View>
        <View style={styles.meta}><MapPin size={14} color={colors.inkMuted} /><Text numberOfLines={1} style={styles.metaText}>{venue.zone}</Text></View>
        <View style={styles.footer}>
          <View style={styles.meta}><Clock3 size={14} color={colors.field} /><Text style={styles.available}>{slots.length ? `${slots.length} horarios` : 'Sin horarios'}</Text></View>
          {firstPrice !== null && <Text style={styles.price}>desde ${firstPrice.toLocaleString('es-AR')}</Text>}
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radii.lg, overflow: 'hidden', ...shadow },
  compactCard: { width: 286 },
  photo: { width: '100%', height: 176, backgroundColor: colors.wash },
  compactPhoto: { height: 138 },
  content: { padding: spacing.x4, gap: spacing.x2 },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.x2 },
  name: { flex: 1, color: colors.ink, fontFamily: type.medium, fontSize: 18, fontWeight: '800' },
  rating: { flexDirection: 'row', gap: 4, alignItems: 'center' },
  ratingText: { color: colors.ink, fontWeight: '700' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 5, minWidth: 0 },
  metaText: { color: colors.inkMuted, fontSize: 14, flexShrink: 1 },
  footer: { marginTop: spacing.x1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.x2 },
  available: { color: colors.field, fontSize: 13, fontWeight: '700' },
  price: { color: colors.ink, fontSize: 14, fontWeight: '800' },
});
