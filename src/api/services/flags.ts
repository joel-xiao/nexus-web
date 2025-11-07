import { apiGet, apiPost, apiPut, apiDelete } from '../base';
import type { FeatureFlag, CreateFeatureFlagRequest, UpdateFeatureFlagRequest, ApiResponse } from '../../types';

export const flagsService = {
  listFlags: async (): Promise<FeatureFlag[]> => {
    const result = await apiGet<FeatureFlag[]>('/api/config/flags');
    return Array.isArray(result) ? result : [];
  },

  getFlag: async (name: string): Promise<FeatureFlag> => {
    const result = await apiGet<{ flag: FeatureFlag }>(`/api/config/flags/${name}`);
    return result.flag;
  },

  createFlag: async (flag: CreateFeatureFlagRequest): Promise<ApiResponse> => {
    return apiPost<ApiResponse>('/api/config/flags', flag);
  },

  updateFlag: async (name: string, flag: UpdateFeatureFlagRequest): Promise<ApiResponse> => {
    const requestBody = { name, ...flag };
    return apiPut<ApiResponse>(`/api/config/flags/${name}`, requestBody);
  },

  deleteFlag: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/flags/${name}`);
  },

  checkFlag: async (name: string): Promise<{ enabled: boolean }> => {
    const result = await apiGet<{ name: string; enabled: boolean }>(`/api/config/flags/${name}/check`);
    return { enabled: result?.enabled || false };
  },
};
