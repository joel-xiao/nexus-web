import { apiGet } from '../base';
import type { ApiResponse } from '../../types';

interface HealthResponse {
  status: 'healthy';
}

interface ReadinessResponse {
  ready: boolean;
}

export const healthService = {
  checkHealth: async (): Promise<ApiResponse<HealthResponse>> => {
    return apiGet<ApiResponse<HealthResponse>>('/health');
  },

  checkReady: async (): Promise<ApiResponse<ReadinessResponse>> => {
    return apiGet<ApiResponse<ReadinessResponse>>('/ready');
  },
};



