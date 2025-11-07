/**
 * 标签和文本工具函数
 */
import {
  ROUTING_STRATEGY_LABELS,
  FEATURE_FLAG_STATUS_LABELS,
  FEATURE_FLAG_STATUS_COLORS,
  ADAPTER_STATUS_LABELS,
  ADAPTER_STATUS_COLORS,
} from '../constants';

/**
 * 获取路由策略的中文标签
 */
export function getRoutingStrategyLabel(strategy: string): string {
  return ROUTING_STRATEGY_LABELS[strategy] || strategy;
}

/**
 * 获取功能标志状态的中文标签
 */
export function getFeatureFlagStatusLabel(status: string): string {
  return FEATURE_FLAG_STATUS_LABELS[status] || status;
}

/**
 * 获取功能标志状态的颜色
 */
export function getFeatureFlagStatusColor(status: string): string {
  return FEATURE_FLAG_STATUS_COLORS[status] || 'default';
}

/**
 * 获取适配器状态的中文标签
 */
export function getAdapterStatusLabel(enabled: boolean): string {
  return ADAPTER_STATUS_LABELS[String(enabled)] || (enabled ? '启用' : '禁用');
}

/**
 * 获取适配器状态的颜色
 */
export function getAdapterStatusColor(enabled: boolean): string {
  return ADAPTER_STATUS_COLORS[String(enabled)] || (enabled ? 'green' : 'red');
}

