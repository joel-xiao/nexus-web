import { adaptersService } from '../api/services/adapters';
import type { AdapterConfig, AdapterBilling } from '../types';

export class AdaptersService {
  /**
   * 获取所有适配器
   */
  async getAll(): Promise<AdapterConfig[]> {
    return adaptersService.listAdapters();
  }

  /**
   * 获取单个适配器
   */
  async getOne(name: string): Promise<AdapterConfig> {
    return adaptersService.getAdapter(name);
  }

  /**
   * 创建或更新适配器
   */
  async save(config: AdapterConfig): Promise<void> {
    await adaptersService.reloadAdapter(config);
  }

  /**
   * 删除适配器
   */
  async delete(name: string): Promise<void> {
    await adaptersService.deleteAdapter(name);
  }

  /**
   * 获取适配器计费信息
   */
  async getBilling(name: string): Promise<AdapterBilling> {
    return adaptersService.getAdapterBilling(name);
  }

  /**
   * 验证适配器配置
   */
  validate(config: Partial<AdapterConfig>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!config.name || config.name.trim() === '') {
      errors.push('适配器名称不能为空');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

export const adaptersServiceInstance = new AdaptersService();



