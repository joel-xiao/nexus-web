import { apiGet, apiPost, apiPut, apiDelete } from '../base';
import type { RoutingRule, CreateRoutingRuleRequest, UpdateRoutingRuleRequest, ApiResponse } from '../../types';

export const routingService = {
  listRoutingRules: async (): Promise<RoutingRule[]> => {
    const result = await apiGet<RoutingRule[]>('/api/config/routing/rules');
    return Array.isArray(result) ? result : [];
  },

  getRoutingRule: async (name: string): Promise<RoutingRule> => {
    const result = await apiGet<{ rule: RoutingRule }>(`/api/config/routing/rules/${name}`);
    return result.rule;
  },

  createRoutingRule: async (rule: CreateRoutingRuleRequest): Promise<ApiResponse> => {
    return apiPost<ApiResponse>('/api/config/routing/rules', rule);
  },

  updateRoutingRule: async (name: string, rule: UpdateRoutingRuleRequest): Promise<ApiResponse> => {
    return apiPut<ApiResponse>(`/api/config/routing/rules/${name}`, rule);
  },

  deleteRoutingRule: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/routing/rules/${name}`);
  },
};

