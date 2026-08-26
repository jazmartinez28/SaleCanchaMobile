import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/tokens';

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <View accessibilityRole="image" accessibilityLabel="Sale Cancha" style={[styles.frame, compact && styles.compact]}>
      <View style={styles.pin}><View style={styles.fieldLine}><View style={styles.centerDot} /></View></View>
      <Text style={[styles.word, compact && styles.wordCompact]}><Text style={styles.sale}>SALE</Text> CANCHA</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { height: 42, flexDirection: 'row', alignItems: 'center', gap: 8 },
  compact: { height: 34 },
  pin: { width: 28, height: 28, borderRadius: 14, borderBottomRightRadius: 4, backgroundColor: colors.field, transform: [{ rotate: '45deg' }], alignItems: 'center', justifyContent: 'center' },
  fieldLine: { width: 17, height: 17, borderRadius: 9, borderWidth: 2, borderColor: colors.lime, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-45deg' }] },
  centerDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.lime },
  word: { color: colors.fieldDark, fontSize: 16, fontWeight: '900', letterSpacing: -0.5 },
  wordCompact: { fontSize: 14 }, sale: { color: '#43D982' },
});
