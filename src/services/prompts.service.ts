import { promptsService } from '../api/services/prompts';
import type { Prompt, CreatePromptRequest } from '../types';

export class PromptsService {
  /**
   * 获取所有提示词
   */
  async getAll(): Promise<Prompt[]> {
    return promptsService.listPrompts();
  }

  /**
   * 获取单个提示词
   */
  async getOne(name: string): Promise<Prompt> {
    return promptsService.getPrompt(name);
  }

  /**
   * 创建或更新提示词
   */
  async save(prompt: CreatePromptRequest): Promise<void> {
    await promptsService.reloadPrompt(prompt);
  }

  /**
   * 删除提示词
   */
  async delete(name: string): Promise<void> {
    await promptsService.deletePrompt(name);
  }

  /**
   * 验证提示词配置
   */
  validate(prompt: Partial<CreatePromptRequest>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!prompt.name || prompt.name.trim() === '') {
      errors.push('提示词名称不能为空');
    }

    if (!prompt.content || prompt.content.trim() === '') {
      errors.push('提示词内容不能为空');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * 提取提示词中的变量
   */
  extractVariables(content: string): string[] {
    const regex = /\{\{(\w+)\}\}/g;
    const variables: string[] = [];
    let match;

    while ((match = regex.exec(content)) !== null) {
      const variable = match[1];
      if (!variables.includes(variable)) {
        variables.push(variable);
      }
    }

    return variables;
  }
}

export const promptsServiceInstance = new PromptsService();



