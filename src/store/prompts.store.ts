import { create } from 'zustand';
import { promptsServiceInstance } from '../services';
import type { Prompt } from '../types';

interface PromptsState {
  prompts: Prompt[];
  loading: boolean;
  error: string | null;
  fetchPrompts: () => Promise<void>;
  refreshPrompts: () => Promise<void>;
}

export const usePromptsStore = create<PromptsState>((set) => ({
  prompts: [],
  loading: false,
  error: null,

  fetchPrompts: async () => {
    set({ loading: true, error: null });
    try {
      const prompts = await promptsServiceInstance.getAll();
      set({ prompts: Array.isArray(prompts) ? prompts : [], loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '获取提示词失败';
      console.error('获取提示词失败:', error);
      set({ prompts: [], loading: false, error: errorMessage });
    }
  },

  refreshPrompts: async () => {
    await usePromptsStore.getState().fetchPrompts();
  },
}));



