import { create } from 'zustand';
import { flagsServiceInstance } from '../services';
import type { FeatureFlag } from '../types';

interface FlagsState {
  flags: FeatureFlag[];
  loading: boolean;
  error: string | null;
  fetchFlags: () => Promise<void>;
  refreshFlags: () => Promise<void>;
}

export const useFlagsStore = create<FlagsState>((set) => ({
  flags: [],
  loading: false,
  error: null,

  fetchFlags: async () => {
    set({ loading: true, error: null });
    try {
      const flags = await flagsServiceInstance.getAll();
      set({ flags: Array.isArray(flags) ? flags : [], loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '获取功能标志失败';
      console.error('获取功能标志失败:', error);
      set({ flags: [], loading: false, error: errorMessage });
    }
  },

  refreshFlags: async () => {
    await useFlagsStore.getState().fetchFlags();
  },
}));



