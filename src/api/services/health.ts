import { apiGet } from '../base';
import type { ApiResponse } from '../../types';

export const healthService = {
  checkHealth: async (): Promise<ApiResponse> => {
    return apiGet<ApiResponse>('/health');
  },

  checkReady: async (): Promise<ApiResponse> => {
    return apiGet<ApiResponse>('/ready');
  },
};

