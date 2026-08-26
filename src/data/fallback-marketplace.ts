import { API_URL } from '@/lib/api';
import type { MarketplaceResponse, Venue } from '@/types/marketplace';

const seeds = [
  ['norte-001', 'Estación Norte Fútbol', 'Vicente López', 'Sintético premium', 'F5', 52000, 'venue-01.webp'],
  ['norte-002', 'La Curva Canchas', 'Olivos', 'Caucho', 'F6', 58500, 'venue-02.webp'],
  ['norte-003', 'Punto Verde', 'Florida', 'Césped natural', 'F7', 65000, 'venue-03.webp'],
  ['norte-004', 'El Andén Fútbol', 'Martínez', 'Sintético', 'F5', 71500, 'venue-04.webp'],
  ['norte-005', 'Brava Arena', 'San Isidro', 'Parquet', 'F5', 78000, 'venue-05.webp'],
  ['norte-006', 'Pórtico Club', 'Beccar', 'Cemento', 'F7', 84500, 'venue-06.webp'],
] as const;

const times = ['18:00', '19:00', '20:00', '21:00', '22:00'];
export const fallbackVenues: Venue[] = seeds.map(([slug, name, zone, surface, fieldType, basePrice, image], index) => ({
  slug, name, zone, address: `Ubicación de referencia · ${zone}`,
  coordinates: { lat: -34.5 + index * 0.008, lng: -58.5 - index * 0.006 },
  rating: 4.7 + (index % 3) / 10, reviews: 18 + index * 9, types: [fieldType], covered: index % 2 === 0,
  surface, services: ['Vestuarios', 'Iluminación', index % 2 ? 'Buffet' : 'Estacionamiento'],
  image: `${API_URL}/venues/${image}`, cancellationHours: 24, depositPercent: 30,
  onlinePaymentsEnabled: index === 0, paymentMode: index === 0 ? 'both' : 'none', paymentHoldMinutes: 15,
  fields: [0, 1].map((fieldIndex) => ({ id: `${slug}-${fieldIndex + 1}`, name: `Cancha ${fieldIndex + 1}`, type: fieldType, dimensions: fieldType === 'F5' ? '36 x 18 m' : '48 x 24 m', surface, covered: index % 2 === 0 && fieldIndex === 0, slots: times.filter((_, timeIndex) => (timeIndex + fieldIndex + index) % 3 !== 0).map((time, priceIndex) => ({ time, price: basePrice + fieldIndex * 4500 + priceIndex * 2500 })) })),
}));

export function fallbackMarketplace(date: string): MarketplaceResponse { return { venues: fallbackVenues, date }; }
