import { apiGet, apiPost, apiPut, apiDelete } from '../base';
import type { RoutingRule, CreateRoutingRuleRequest, UpdateRoutingRuleRequest, ApiResponse } from '../../types';

export const routingService = {
  listRoutingRules: async (): Promise<RoutingRule[]> => {
    // 后端直接返回数组，不包装在 { status: "ok", data: [...] } 中
    // apiRequest 会处理这种情况，直接返回数组
    const result = await apiGet<RoutingRule[]>('/api/config/routing/rules');
    // 确保返回数组
    return Array.isArray(result) ? result : [];
  },

  getRoutingRule: async (name: string): Promise<RoutingRule> => {
    // 后端返回格式: { status: "ok", data: { rule: {...} } }
    const result = await apiGet<{ rule: RoutingRule }>(`/api/config/routing/rules/${name}`);
    return result.rule;
  },

  createRoutingRule: async (rule: CreateRoutingRuleRequest): Promise<ApiResponse> => {
    // 后端返回格式: { status: "ok", data: { rule: string } }
    return apiPost<ApiResponse<{ rule: string }>>('/api/config/routing/rules', rule);
  },

  updateRoutingRule: async (name: string, rule: UpdateRoutingRuleRequest): Promise<ApiResponse> => {
    // 后端返回格式: { status: "ok", data: { rule: string } }
    // 更新时不需要在请求体中包含 name 字段，因为路径参数已包含
    return apiPut<ApiResponse<{ rule: string }>>(`/api/config/routing/rules/${name}`, rule);
  },

  deleteRoutingRule: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/routing/rules/${name}`);
  },
};

