import { create } from 'zustand';
import { routingServiceInstance } from '../services';
import type { RoutingRule } from '../types';

interface RoutingState {
  rules: RoutingRule[];
  loading: boolean;
  error: string | null;
  fetchRules: () => Promise<void>;
  refreshRules: () => Promise<void>;
}

export const useRoutingStore = create<RoutingState>((set) => ({
  rules: [],
  loading: false,
  error: null,

  fetchRules: async () => {
    set({ loading: true, error: null });
    try {
      const rules = await routingServiceInstance.getAll();
      set({ rules: Array.isArray(rules) ? rules : [], loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '获取路由规则失败';
      console.error('获取路由规则失败:', error);
      set({ rules: [], loading: false, error: errorMessage });
    }
  },

  refreshRules: async () => {
    await useRoutingStore.getState().fetchRules();
  },
}));



