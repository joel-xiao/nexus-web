import { create } from 'zustand';
import { healthService } from '../api/services/health';

interface HealthState {
  status: 'healthy' | 'unhealthy' | 'unknown';
  loading: boolean;
  checkHealth: () => Promise<void>;
}

export const useHealthStore = create<HealthState>((set) => ({
  status: 'unknown',
  loading: false,

  checkHealth: async () => {
    set({ loading: true });
    try {
      await healthService.checkHealth();
      set({ status: 'healthy', loading: false });
    } catch (error) {
      console.error('健康检查失败:', error);
      set({ status: 'unhealthy', loading: false });
    }
  },
}));



