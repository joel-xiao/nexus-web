import { configService } from '../api/services/config';
import type { ConfigExport } from '../types';

export class ConfigService {
  /**
   * 导出配置
   */
  async export(): Promise<ConfigExport> {
    return configService.exportConfig();
  }

  /**
   * 导入配置
   */
  async import(config: ConfigExport): Promise<void> {
    await configService.importConfig(config);
  }

  /**
   * 导出配置为 JSON 文件
   */
  async exportToFile(filename?: string): Promise<void> {
    const config = await this.export();
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `nexus-config-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /**
   * 从文件导入配置
   */
  async importFromFile(file: File): Promise<ConfigExport> {
    const text = await file.text();
    const config: ConfigExport = JSON.parse(text);
    await this.import(config);
    return config;
  }

  /**
   * 验证配置格式
   */
  validate(config: any): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!config || typeof config !== 'object') {
      errors.push('配置格式不正确');
      return { valid: false, errors };
    }

    // 可以添加更详细的验证逻辑

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

export const configServiceInstance = new ConfigService();



