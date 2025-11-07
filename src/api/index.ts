// API 统一导出
export { apiClient, apiGet, apiPost, apiPut, apiDelete } from './base';
export { healthService } from './services/health';
export { invokeService } from './services/invoke';
export { adaptersService } from './services/adapters';
export { routingService } from './services/routing';
export { flagsService } from './services/flags';
export { promptsService } from './services/prompts';
export { configService } from './services/config';

// 为了保持向后兼容，导出旧的 nexusApi 对象
import { healthService } from './services/health';
import { invokeService } from './services/invoke';
import { adaptersService } from './services/adapters';
import { routingService } from './services/routing';
import { flagsService } from './services/flags';
import { promptsService } from './services/prompts';
import { configService } from './services/config';

export const nexusApi = {
  // 健康检查
  checkHealth: healthService.checkHealth,
  checkReady: healthService.checkReady,

  // 模型调用
  invokeModel: invokeService.invokeModel,

  // 适配器管理
  listAdapters: adaptersService.listAdapters,
  getAdapter: adaptersService.getAdapter,
  reloadAdapter: adaptersService.reloadAdapter,
  deleteAdapter: adaptersService.deleteAdapter,
  getAdapterBilling: adaptersService.getAdapterBilling,

  // 路由规则管理
  listRoutingRules: routingService.listRoutingRules,
  getRoutingRule: routingService.getRoutingRule,
  createRoutingRule: routingService.createRoutingRule,
  updateRoutingRule: routingService.updateRoutingRule,
  deleteRoutingRule: routingService.deleteRoutingRule,

  // 功能标志管理
  listFlags: flagsService.listFlags,
  getFlag: flagsService.getFlag,
  createFlag: flagsService.createFlag,
  updateFlag: flagsService.updateFlag,
  deleteFlag: flagsService.deleteFlag,
  checkFlag: flagsService.checkFlag,

  // 提示词管理
  listPrompts: promptsService.listPrompts,
  getPrompt: promptsService.getPrompt,
  reloadPrompt: promptsService.reloadPrompt,
  deletePrompt: promptsService.deletePrompt,

  // 配置导入导出
  exportConfig: configService.exportConfig,
  importConfig: configService.importConfig,
};



