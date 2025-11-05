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

