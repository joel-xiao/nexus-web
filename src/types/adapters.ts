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



