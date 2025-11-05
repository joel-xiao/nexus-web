// API 响应类型
export interface ApiResponse<T = any> {
  status: 'ok' | 'error';
  data?: T;
  message?: string;
}

// 模型调用相关类型
export interface InvokeRequest {
  input: string;
  adapter?: string;
  user_id?: string;
}

export interface InvokeResponse {
  result: string;
  tasks: string[];
  adapter_used: string;
}

// 适配器相关类型
export interface AdapterConfig {
  name: string;
  api_key?: string;
  model?: string;
  base_url?: string;
  enabled: boolean;
}

export interface AdapterBilling {
  total_tokens?: number;
  total_cost?: number;
  requests?: number;
}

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

// 功能标志相关类型
export interface FeatureFlag {
  name: string;
  status: 'enabled' | 'disabled' | 'gradual';
  description?: string;
  percentage?: number;
}

export interface CreateFeatureFlagRequest {
  name: string;
  status: 'enabled' | 'disabled' | 'gradual';
  description?: string;
  percentage?: number;
}

// 提示词相关类型
export interface Prompt {
  name: string;
  content: string;
  variables?: string[];
}

export interface CreatePromptRequest {
  name: string;
  content: string;
}

// 配置导入导出类型
export interface ConfigExport {
  adapters?: AdapterConfig[];
  routing_rules?: RoutingRule[];
  flags?: FeatureFlag[];
  prompts?: Prompt[];
}

