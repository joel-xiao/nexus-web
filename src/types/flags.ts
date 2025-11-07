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

// 更新功能标志请求（不需要 name 字段）
export interface UpdateFeatureFlagRequest {
  status: 'enabled' | 'disabled' | 'gradual';
  description?: string;
  percentage?: number;
}



