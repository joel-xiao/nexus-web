import { apiGet, apiPost, apiPut, apiDelete } from '../base';
import type { FeatureFlag, CreateFeatureFlagRequest, UpdateFeatureFlagRequest, ApiResponse } from '../../types';

export const flagsService = {
  listFlags: async (): Promise<FeatureFlag[]> => {
    // 后端直接返回数组，不包装在 { status: "ok", data: [...] } 中
    // apiRequest 会处理这种情况，直接返回数组
    const result = await apiGet<FeatureFlag[]>('/api/config/flags');
    // 确保返回数组
    return Array.isArray(result) ? result : [];
  },

  getFlag: async (name: string): Promise<FeatureFlag> => {
    // 后端返回格式: { status: "ok", data: { flag: {...} } }
    const result = await apiGet<{ flag: FeatureFlag }>(`/api/config/flags/${name}`);
    return result.flag;
  },

  createFlag: async (flag: CreateFeatureFlagRequest): Promise<ApiResponse> => {
    // 后端返回格式: { status: "ok", data: { name: string, enabled: boolean } }
    return apiPost<ApiResponse>('/api/config/flags', flag);
  },

  updateFlag: async (name: string, flag: UpdateFeatureFlagRequest): Promise<ApiResponse> => {
    // 后端返回格式: { status: "ok", data: { name: string, enabled: boolean } }
    // 更新时请求体只需要 status, description, percentage，不需要 name 字段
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
