import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { api } from '@/lib/api';

export type PanelComplex = { id: string; name: string; zone: string; accessRole: string; permissions: Record<string, boolean> };
export type PanelState = { complex: { id: string; name: string; zone: string }; courts: { id: string; nombre: string; tipo: string; horarios: string[]; valle: number; pico: number }[]; reservations: { id: string; canchaId: string; hora: string; cliente: string; estado: string; precio: number; origen: string }[]; blocks: { id: string; canchaId: string; hora: string; motivo: string }[]; recurring: { id: string; canchaId: string; hora: string; cliente: string }[] };

export function useComplexes(enabled = true) { return useQuery({ queryKey: ['panel-complexes'], queryFn: () => api<{ complexes: PanelComplex[] }>('/api/panel/complexes', { authenticated: true }), enabled }); }
export function usePanelState(complexId?: string, date = format(new Date(), 'yyyy-MM-dd')) { return useQuery({ queryKey: ['panel-state', complexId, date], queryFn: () => api<PanelState>(`/api/panel/state?complexId=${complexId}&date=${date}`, { authenticated: true }), enabled: Boolean(complexId) }); }
