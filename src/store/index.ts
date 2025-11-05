// Store 统一导出，保持向后兼容
import { useAdaptersStore } from './adapters.store';
import { useRoutingStore } from './routing.store';
import { useFlagsStore } from './flags.store';
import { usePromptsStore } from './prompts.store';
import { useHealthStore } from './health.store';

// 导出各个 store
export { useAdaptersStore } from './adapters.store';
export { useRoutingStore } from './routing.store';
export { useFlagsStore } from './flags.store';
export { usePromptsStore } from './prompts.store';
export { useHealthStore } from './health.store';

// 为了保持向后兼容，创建一个统一的 store hook
export const useAppStore = () => {
  const adapters = useAdaptersStore();
  const routing = useRoutingStore();
  const flags = useFlagsStore();
  const prompts = usePromptsStore();
  const health = useHealthStore();

  return {
    // 适配器
    adapters: adapters.adapters,
    loadingAdapters: adapters.loading,
    fetchAdapters: adapters.fetchAdapters,

    // 路由规则
    routingRules: routing.rules,
    loadingRules: routing.loading,
    fetchRoutingRules: routing.fetchRules,

    // 功能标志
    flags: flags.flags,
    loadingFlags: flags.loading,
    fetchFlags: flags.fetchFlags,

    // 提示词
    prompts: prompts.prompts,
    loadingPrompts: prompts.loading,
    fetchPrompts: prompts.fetchPrompts,

    // 健康状态
    healthStatus: health.status,
    checkHealth: health.checkHealth,
  };
};
