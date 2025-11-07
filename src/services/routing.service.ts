import { routingService } from '../api/services/routing';
import type { RoutingRule, CreateRoutingRuleRequest } from '../types';

export class RoutingService {
  /**
   * 获取所有路由规则
   */
  async getAll(): Promise<RoutingRule[]> {
    return routingService.listRoutingRules();
  }

  /**
   * 获取单个路由规则
   */
  async getOne(name: string): Promise<RoutingRule> {
    return routingService.getRoutingRule(name);
  }

  /**
   * 创建路由规则
   */
  async create(rule: CreateRoutingRuleRequest): Promise<void> {
    await routingService.createRoutingRule(rule);
  }

  /**
   * 更新路由规则
   */
  async update(name: string, rule: CreateRoutingRuleRequest): Promise<void> {
    await routingService.updateRoutingRule(name, rule);
  }

  /**
   * 删除路由规则
   */
  async delete(name: string): Promise<void> {
    await routingService.deleteRoutingRule(name);
  }

  /**
   * 验证路由规则配置
   */
  validate(rule: Partial<CreateRoutingRuleRequest>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!rule.name || rule.name.trim() === '') {
      errors.push('路由规则名称不能为空');
    }

    if (!rule.strategy) {
      errors.push('请选择路由策略');
    }

    if (!rule.models || rule.models.length === 0) {
      errors.push('至少需要配置一个模型');
    }

    if (rule.models) {
      rule.models.forEach((model, index) => {
        if (!model.model_name || model.model_name.trim() === '') {
          errors.push(`模型 ${index + 1} 的名称不能为空`);
        }
        if (!model.adapter_name || model.adapter_name.trim() === '') {
          errors.push(`模型 ${index + 1} 的适配器不能为空`);
        }
        if (model.weight && model.weight < 1) {
          errors.push(`模型 ${index + 1} 的权重必须大于等于 1`);
        }
      });
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

export const routingServiceInstance = new RoutingService();



