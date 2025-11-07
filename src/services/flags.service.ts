import { flagsService } from '../api/services/flags';
import type { FeatureFlag, CreateFeatureFlagRequest } from '../types';

export class FlagsService {
  /**
   * 获取所有功能标志
   */
  async getAll(): Promise<FeatureFlag[]> {
    return flagsService.listFlags();
  }

  /**
   * 获取单个功能标志
   */
  async getOne(name: string): Promise<FeatureFlag> {
    return flagsService.getFlag(name);
  }

  /**
   * 创建功能标志
   */
  async create(flag: CreateFeatureFlagRequest): Promise<void> {
    await flagsService.createFlag(flag);
  }

  /**
   * 更新功能标志
   */
  async update(name: string, flag: CreateFeatureFlagRequest): Promise<void> {
    await flagsService.updateFlag(name, flag);
  }

  /**
   * 删除功能标志
   */
  async delete(name: string): Promise<void> {
    await flagsService.deleteFlag(name);
  }

  /**
   * 检查功能标志状态
   */
  async check(name: string): Promise<boolean> {
    const result = await flagsService.checkFlag(name);
    return result.enabled;
  }

  /**
   * 验证功能标志配置
   */
  validate(flag: Partial<CreateFeatureFlagRequest>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!flag.name || flag.name.trim() === '') {
      errors.push('功能标志名称不能为空');
    }

    if (!flag.status) {
      errors.push('请选择功能标志状态');
    }

    if (flag.status === 'gradual') {
      if (flag.percentage === undefined || flag.percentage === null) {
        errors.push('渐进式发布必须设置百分比');
      } else if (flag.percentage < 0 || flag.percentage > 100) {
        errors.push('百分比必须在 0-100 之间');
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

export const flagsServiceInstance = new FlagsService();



