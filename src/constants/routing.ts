/**
 * 路由规则相关常量
 */

// 路由策略中英文映射
export const ROUTING_STRATEGY_LABELS: Record<string, string> = {
  round_robin: '轮询',
  random: '随机',
  weighted: '加权',
  least_connections: '最少连接',
  user_based: '基于用户',
  hash_based: '哈希',
};

// 路由策略说明
export const ROUTING_STRATEGY_DESCRIPTIONS: Record<string, string> = {
  round_robin: '按顺序依次分配请求到各个模型',
  random: '随机选择一个模型处理请求',
  weighted: '根据配置的权重分配请求',
  least_connections: '选择当前连接数最少的模型',
  user_based: '根据用户ID固定分配到特定模型',
  hash_based: '根据请求内容的哈希值分配模型',
};

