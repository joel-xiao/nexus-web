import axios, { type AxiosInstance } from 'axios';
import type {
  ApiResponse,
  InvokeRequest,
  InvokeResponse,
  AdapterConfig,
  AdapterBilling,
  RoutingRule,
  CreateRoutingRuleRequest,
  FeatureFlag,
  CreateFeatureFlagRequest,
  Prompt,
  CreatePromptRequest,
  ConfigExport,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => {
    const data = response.data as ApiResponse;
    if (data.status === 'error') {
      return Promise.reject(new Error(data.message || '请求失败'));
    }
    return response;
  },
  (error) => {
    if (error.response?.data?.message) {
      return Promise.reject(new Error(error.response.data.message));
    }
    return Promise.reject(error);
  }
);

export const nexusApi = {
  // 健康检查
  async checkHealth(): Promise<ApiResponse> {
    const response = await apiClient.get('/health');
    return response.data;
  },

  async checkReady(): Promise<ApiResponse> {
    const response = await apiClient.get('/ready');
    return response.data;
  },

  // 模型调用
  async invokeModel(request: InvokeRequest): Promise<InvokeResponse> {
    const response = await apiClient.post<ApiResponse<InvokeResponse>>('/api/invoke', request);
    return response.data.data!;
  },

  // 适配器管理
  async listAdapters(): Promise<AdapterConfig[]> {
    const response = await apiClient.get<ApiResponse<AdapterConfig[]>>('/api/config/adapters');
    return response.data.data || [];
  },

  async getAdapter(name: string): Promise<AdapterConfig> {
    const response = await apiClient.get<ApiResponse<AdapterConfig>>(`/api/config/adapters/${name}`);
    return response.data.data!;
  },

  async reloadAdapter(config: AdapterConfig): Promise<ApiResponse> {
    const response = await apiClient.put<ApiResponse>('/api/config/reload/adapter', config);
    return response.data;
  },

  async deleteAdapter(name: string): Promise<ApiResponse> {
    const response = await apiClient.delete<ApiResponse>(`/api/config/adapters/${name}`);
    return response.data;
  },

  async getAdapterBilling(name: string): Promise<AdapterBilling> {
    const response = await apiClient.get<ApiResponse<AdapterBilling>>(`/api/config/adapters/${name}/billing`);
    return response.data.data || {};
  },

  // 路由规则管理
  async listRoutingRules(): Promise<RoutingRule[]> {
    const response = await apiClient.get<ApiResponse<RoutingRule[]>>('/api/config/routing/rules');
    return response.data.data || [];
  },

  async getRoutingRule(name: string): Promise<RoutingRule> {
    const response = await apiClient.get<ApiResponse<RoutingRule>>(`/api/config/routing/rules/${name}`);
    return response.data.data!;
  },

  async createRoutingRule(rule: CreateRoutingRuleRequest): Promise<ApiResponse> {
    const response = await apiClient.post<ApiResponse>('/api/config/routing/rules', rule);
    return response.data;
  },

  async updateRoutingRule(name: string, rule: CreateRoutingRuleRequest): Promise<ApiResponse> {
    const response = await apiClient.put<ApiResponse>(`/api/config/routing/rules/${name}`, rule);
    return response.data;
  },

  async deleteRoutingRule(name: string): Promise<ApiResponse> {
    const response = await apiClient.delete<ApiResponse>(`/api/config/routing/rules/${name}`);
    return response.data;
  },

  // 功能标志管理
  async listFlags(): Promise<FeatureFlag[]> {
    const response = await apiClient.get<ApiResponse<FeatureFlag[]>>('/api/config/flags');
    return response.data.data || [];
  },

  async getFlag(name: string): Promise<FeatureFlag> {
    const response = await apiClient.get<ApiResponse<FeatureFlag>>(`/api/config/flags/${name}`);
    return response.data.data!;
  },

  async createFlag(flag: CreateFeatureFlagRequest): Promise<ApiResponse> {
    const response = await apiClient.post<ApiResponse>('/api/config/flags', flag);
    return response.data;
  },

  async updateFlag(name: string, flag: CreateFeatureFlagRequest): Promise<ApiResponse> {
    const response = await apiClient.put<ApiResponse>(`/api/config/flags/${name}`, flag);
    return response.data;
  },

  async deleteFlag(name: string): Promise<ApiResponse> {
    const response = await apiClient.delete<ApiResponse>(`/api/config/flags/${name}`);
    return response.data;
  },

  async checkFlag(name: string): Promise<{ enabled: boolean }> {
    const response = await apiClient.get<ApiResponse<{ enabled: boolean }>>(`/api/config/flags/${name}/check`);
    return response.data.data || { enabled: false };
  },

  // 提示词管理
  async listPrompts(): Promise<Prompt[]> {
    const response = await apiClient.get<ApiResponse<Prompt[]>>('/api/config/prompts');
    return response.data.data || [];
  },

  async getPrompt(name: string): Promise<Prompt> {
    const response = await apiClient.get<ApiResponse<Prompt>>(`/api/config/prompts/${name}`);
    return response.data.data!;
  },

  async reloadPrompt(prompt: CreatePromptRequest): Promise<ApiResponse> {
    const response = await apiClient.put<ApiResponse>('/api/config/reload/prompt', prompt);
    return response.data;
  },

  async deletePrompt(name: string): Promise<ApiResponse> {
    const response = await apiClient.delete<ApiResponse>(`/api/config/prompts/${name}`);
    return response.data;
  },

  // 配置导入导出
  async exportConfig(): Promise<ConfigExport> {
    const response = await apiClient.get<ApiResponse<ConfigExport>>('/api/config/export');
    return response.data.data || {};
  },

  async importConfig(config: ConfigExport): Promise<ApiResponse> {
    const response = await apiClient.post<ApiResponse>('/api/config/import', config);
    return response.data;
  },
};

