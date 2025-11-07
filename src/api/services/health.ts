import { apiGet } from '../base';
import type { ApiResponse } from '../../types';

// 健康检查响应类型
interface HealthResponse {
  status: 'healthy';
}

interface ReadinessResponse {
  ready: boolean;
}

export const healthService = {
  checkHealth: async (): Promise<ApiResponse<HealthResponse>> => {
    // 后端返回格式: { status: "ok", data: { status: "healthy" } }
    return apiGet<ApiResponse<HealthResponse>>('/health');
  },

  checkReady: async (): Promise<ApiResponse<ReadinessResponse>> => {
    // 后端返回格式: { status: "ok", data: { ready: boolean } }
    return apiGet<ApiResponse<ReadinessResponse>>('/ready');
  },
};



