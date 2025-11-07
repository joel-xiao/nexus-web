import { apiGet, apiPut, apiDelete } from '../base';
import type { AdapterConfig, AdapterBilling, ApiResponse } from '../../types';

interface AdaptersListResponse {
  adapters: AdapterConfig[];
}

interface AdapterDetailResponse {
  adapter: AdapterConfig;
}

interface BillingResponse {
  stats: AdapterBilling;
}

export const adaptersService = {
  listAdapters: async (): Promise<AdapterConfig[]> => {
    const result = await apiGet<AdapterConfig[] | AdaptersListResponse>('/api/config/adapters');
    
    const response = result as AdaptersListResponse;
    if (response.adapters && Array.isArray(response.adapters)) {
      return response.adapters;
    }
    
    return [];
  },

  getAdapter: async (name: string): Promise<AdapterConfig> => {
    const result = await apiGet<AdapterDetailResponse>(`/api/config/adapters/${name}`);
    return result.adapter;
  },

  reloadAdapter: async (config: AdapterConfig): Promise<ApiResponse> => {
    return apiPut<ApiResponse>('/api/config/reload/adapter', config);
  },

  deleteAdapter: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/adapters/${name}`);
  },

  getAdapterBilling: async (name: string): Promise<AdapterBilling> => {
    const result = await apiGet<BillingResponse>(`/api/config/adapters/${name}/billing`);
    return result.stats;
  },
};

