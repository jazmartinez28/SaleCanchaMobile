import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';

import { api } from '@/lib/api';
import { fallbackMarketplace } from '@/data/fallback-marketplace';
import type { MarketplaceResponse } from '@/types/marketplace';

export function useMarketplace(date = format(new Date(), 'yyyy-MM-dd')) {
  return useQuery({ queryKey: ['marketplace', date], queryFn: async () => {
    try { return await api<MarketplaceResponse>(`/api/marketplace?date=${date}`); }
    catch (error) {
      if (__DEV__) return fallbackMarketplace(date);
      throw error;
    }
  } });
}
