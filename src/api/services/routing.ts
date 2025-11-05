import { apiGet, apiPost, apiPut, apiDelete } from '../base';
import type { RoutingRule, CreateRoutingRuleRequest, ApiResponse } from '../../types';

export const routingService = {
  listRoutingRules: async (): Promise<RoutingRule[]> => {
    // 后端直接返回数组，不包装在 { status: "ok", data: [...] } 中
    // apiRequest 会处理这种情况，直接返回数组
    const result = await apiGet<RoutingRule[]>('/api/config/routing/rules');
    // 确保返回数组
    return Array.isArray(result) ? result : [];
  },

  getRoutingRule: async (name: string): Promise<RoutingRule> => {
    const result = await apiGet<any>(`/api/config/routing/rules/${name}`);
    // 后端返回格式: { status: "ok", data: { rule: {...} } }
    return result.data?.rule || result.rule || result;
  },

  createRoutingRule: async (rule: CreateRoutingRuleRequest): Promise<ApiResponse> => {
    return apiPost<ApiResponse>('/api/config/routing/rules', rule);
  },

  updateRoutingRule: async (name: string, rule: CreateRoutingRuleRequest): Promise<ApiResponse> => {
    return apiPut<ApiResponse>(`/api/config/routing/rules/${name}`, rule);
  },

  deleteRoutingRule: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/routing/rules/${name}`);
  },
};

