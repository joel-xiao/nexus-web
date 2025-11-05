import { create } from 'zustand';
import { nexusApi } from '../api/client';
import type { AdapterConfig, RoutingRule, FeatureFlag, Prompt } from '../types';

interface AppState {
  // 适配器
  adapters: AdapterConfig[];
  loadingAdapters: boolean;
  fetchAdapters: () => Promise<void>;

  // 路由规则
  routingRules: RoutingRule[];
  loadingRules: boolean;
  fetchRoutingRules: () => Promise<void>;

  // 功能标志
  flags: FeatureFlag[];
  loadingFlags: boolean;
  fetchFlags: () => Promise<void>;

  // 提示词
  prompts: Prompt[];
  loadingPrompts: boolean;
  fetchPrompts: () => Promise<void>;

  // 系统健康状态
  healthStatus: 'healthy' | 'unhealthy' | 'unknown';
  checkHealth: () => Promise<void>;
}

export const useAppStore = create<AppState>((set) => ({
  // 适配器
  adapters: [],
  loadingAdapters: false,
  fetchAdapters: async () => {
    set({ loadingAdapters: true });
    try {
      const adapters = await nexusApi.listAdapters();
      set({ adapters, loadingAdapters: false });
    } catch (error) {
      console.error('获取适配器失败:', error);
      set({ loadingAdapters: false });
    }
  },

  // 路由规则
  routingRules: [],
  loadingRules: false,
  fetchRoutingRules: async () => {
    set({ loadingRules: true });
    try {
      const rules = await nexusApi.listRoutingRules();
      set({ routingRules: rules, loadingRules: false });
    } catch (error) {
      console.error('获取路由规则失败:', error);
      set({ loadingRules: false });
    }
  },

  // 功能标志
  flags: [],
  loadingFlags: false,
  fetchFlags: async () => {
    set({ loadingFlags: true });
    try {
      const flags = await nexusApi.listFlags();
      set({ flags, loadingFlags: false });
    } catch (error) {
      console.error('获取功能标志失败:', error);
      set({ loadingFlags: false });
    }
  },

  // 提示词
  prompts: [],
  loadingPrompts: false,
  fetchPrompts: async () => {
    set({ loadingPrompts: true });
    try {
      const prompts = await nexusApi.listPrompts();
      set({ prompts, loadingPrompts: false });
    } catch (error) {
      console.error('获取提示词失败:', error);
      set({ loadingPrompts: false });
    }
  },

  // 系统健康状态
  healthStatus: 'unknown',
  checkHealth: async () => {
    try {
      await nexusApi.checkHealth();
      set({ healthStatus: 'healthy' });
    } catch (error) {
      set({ healthStatus: 'unhealthy' });
    }
  },
}));

