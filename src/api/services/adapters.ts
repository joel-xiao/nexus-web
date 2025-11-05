import { apiGet, apiPut, apiDelete } from '../base';
import type { AdapterConfig, AdapterBilling, ApiResponse } from '../../types';

// 后端响应类型
interface AdaptersListResponse {
  data?: {
    adapters?: AdapterConfig[];
  };
}

interface AdapterDetailResponse {
  data?: {
    adapter?: AdapterConfig;
  };
  adapter?: AdapterConfig;
}

interface BillingResponse {
  data?: {
    stats?: AdapterBilling;
  };
  stats?: AdapterBilling;
}

export const adaptersService = {
  listAdapters: async (): Promise<AdapterConfig[]> => {
    const result = await apiGet<AdapterConfig[] | AdaptersListResponse>('/api/config/adapters');
    // 后端返回格式: { status: "ok", data: { adapters: [...] } }
    if (Array.isArray(result)) {
      return result;
    }
    // 处理包装在 data 中的情况
    if (result && 'data' in result && result.data) {
      if (Array.isArray(result.data)) {
        return result.data;
      }
      if (result.data.adapters && Array.isArray(result.data.adapters)) {
        return result.data.adapters;
      }
    }
    return [];
  },

  getAdapter: async (name: string): Promise<AdapterConfig> => {
    const result = await apiGet<AdapterConfig | AdapterDetailResponse>(`/api/config/adapters/${name}`);
    // 后端返回格式: { status: "ok", data: { adapter: {...} } }
    if ('data' in result && result.data?.adapter) {
      return result.data.adapter;
    }
    if ('adapter' in result && result.adapter) {
      return result.adapter;
    }
    return result as AdapterConfig;
  },

  reloadAdapter: async (config: AdapterConfig): Promise<ApiResponse> => {
    return apiPut<ApiResponse>('/api/config/reload/adapter', config);
  },

  deleteAdapter: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/adapters/${name}`);
  },

  getAdapterBilling: async (name: string): Promise<AdapterBilling> => {
    const result = await apiGet<BillingResponse>(`/api/config/adapters/${name}/billing`);
    // 后端返回格式: { status: "ok", data: { adapter: "...", stats: {...} } }
    const stats = result.data?.stats || result.stats || {};
    return {
      total_tokens: stats.total_tokens,
      total_cost: stats.total_cost,
      requests: stats.requests,
    };
  },
};

