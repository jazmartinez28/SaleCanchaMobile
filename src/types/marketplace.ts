export type Slot = { time: string; price: number };
export type Field = { id: string; name: string; type: string; dimensions?: string; surface: string; covered: boolean; slots: Slot[] };
export type Venue = {
  slug: string; name: string; zone: string; address: string; coordinates: { lat: number; lng: number };
  rating: number; reviews: number; types: string[]; covered: boolean; surface: string; services: string[];
  image: string; cancellationHours: number; depositPercent: number; onlinePaymentsEnabled: boolean;
  paymentMode: string; paymentHoldMinutes: number; fields: Field[]; mapsUrl?: string;
};
export type MarketplaceResponse = { venues: Venue[]; date: string };
