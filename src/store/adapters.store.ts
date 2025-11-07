import { create } from 'zustand';
import { adaptersServiceInstance } from '../services';
import type { AdapterConfig } from '../types';

interface AdaptersState {
  adapters: AdapterConfig[];
  loading: boolean;
  error: string | null;
  fetchAdapters: () => Promise<void>;
  refreshAdapters: () => Promise<void>;
}

export const useAdaptersStore = create<AdaptersState>((set) => ({
  adapters: [],
  loading: false,
  error: null,

  fetchAdapters: async () => {
    set({ loading: true, error: null });
    try {
      const adapters = await adaptersServiceInstance.getAll();
      set({ adapters: Array.isArray(adapters) ? adapters : [], loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '获取适配器失败';
      console.error('获取适配器失败:', error);
      set({ adapters: [], loading: false, error: errorMessage });
    }
  },

  refreshAdapters: async () => {
    await useAdaptersStore.getState().fetchAdapters();
  },
}));



