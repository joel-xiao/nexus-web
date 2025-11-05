import { apiGet, apiPost, apiPut, apiDelete } from '../base';
import type { FeatureFlag, CreateFeatureFlagRequest, ApiResponse } from '../../types';

export const flagsService = {
  listFlags: async (): Promise<FeatureFlag[]> => {
    // 后端直接返回数组，不包装在 { status: "ok", data: [...] } 中
    // apiRequest 会处理这种情况，直接返回数组
    const result = await apiGet<FeatureFlag[]>('/api/config/flags');
    // 确保返回数组
    return Array.isArray(result) ? result : [];
  },

  getFlag: async (name: string): Promise<FeatureFlag> => {
    const result = await apiGet<any>(`/api/config/flags/${name}`);
    // 后端返回格式: { status: "ok", data: { flag: {...} } }
    return result.data?.flag || result.flag || result;
  },

  createFlag: async (flag: CreateFeatureFlagRequest): Promise<ApiResponse> => {
    return apiPost<ApiResponse>('/api/config/flags', flag);
  },

  updateFlag: async (name: string, flag: CreateFeatureFlagRequest): Promise<ApiResponse> => {
    return apiPut<ApiResponse>(`/api/config/flags/${name}`, flag);
  },

  deleteFlag: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/flags/${name}`);
  },

  checkFlag: async (name: string): Promise<{ enabled: boolean }> => {
    // 后端直接返回 FlagResponse { name, enabled }
    const result = await apiGet<{ name: string; enabled: boolean }>(`/api/config/flags/${name}/check`);
    return { enabled: result?.enabled || false };
  },
};

