// 配置导入导出类型
import type { AdapterConfig } from './adapters';
import type { RoutingRule } from './routing';
import type { FeatureFlag } from './flags';
import type { Prompt } from './prompts';

export interface ConfigExport {
  adapters?: AdapterConfig[];
  routing_rules?: RoutingRule[];
  flags?: FeatureFlag[];
  prompts?: Prompt[];
}



