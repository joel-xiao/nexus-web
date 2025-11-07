// 路由规则相关类型
export type RoutingStrategy = 
  | 'round_robin' 
  | 'random' 
  | 'weighted' 
  | 'least_connections' 
  | 'user_based' 
  | 'hash_based';

export interface RoutingRuleModel {
  model_name: string;
  adapter_name: string;
  weight: number;
  enabled: boolean;
}

export interface RoutingRule {
  name: string;
  strategy: RoutingStrategy;
  models: RoutingRuleModel[];
  priority?: number;
}

export interface CreateRoutingRuleRequest {
  name: string;
  strategy: RoutingStrategy;
  models: RoutingRuleModel[];
  priority?: number;
}

// 更新路由规则请求（不需要 name 字段）
export interface UpdateRoutingRuleRequest {
  strategy: RoutingStrategy;
  models: RoutingRuleModel[];
  priority?: number;
}



