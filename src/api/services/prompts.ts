import { apiGet, apiPut, apiDelete } from '../base';
import type { Prompt, CreatePromptRequest, ApiResponse } from '../../types';

// 后端请求类型（需要转换）
interface ReloadPromptRequest {
  name: string;
  template: string;
  enabled: boolean;
}

// 后端响应类型（可能字段名不同）
interface BackendPrompt {
  name: string;
  template?: string;
  content?: string;
  enabled?: boolean;
}

export const promptsService = {
  listPrompts: async (): Promise<Prompt[]> => {
    // 后端返回格式: { status: "ok", data: { prompts: [...] } }
    const result = await apiGet<{ prompts: BackendPrompt[] } | BackendPrompt[]>('/api/config/prompts');
    let promptsList: BackendPrompt[] = [];
    
    // 处理不同的返回格式
    if (Array.isArray(result)) {
      promptsList = result;
    } else if (result && 'prompts' in result && Array.isArray(result.prompts)) {
      promptsList = result.prompts;
    }
    
    // 转换后端数据格式到前端格式
    return promptsList.map((item: BackendPrompt) => ({
      name: item.name,
      content: item.template || item.content || '',
      variables: undefined, // 后端可能没有这个字段，需要从 template 解析
    }));
  },

  getPrompt: async (name: string): Promise<Prompt> => {
    // 后端返回格式: { status: "ok", data: { prompt: {...} } }
    const result = await apiGet<{ prompt: BackendPrompt }>(`/api/config/prompts/${name}`);
    const backendPrompt = result.prompt || (result as unknown as BackendPrompt);
    
    return {
      name: backendPrompt.name,
      content: backendPrompt.template || backendPrompt.content || '',
      variables: undefined,
    };
  },

  reloadPrompt: async (prompt: CreatePromptRequest): Promise<ApiResponse> => {
    // 转换前端格式到后端格式
    const backendRequest: ReloadPromptRequest = {
      name: prompt.name,
      template: prompt.content, // 前端使用 content，后端使用 template
      enabled: true, // 默认启用，后端需要这个字段
    };
    return apiPut<ApiResponse>('/api/config/reload/prompt', backendRequest);
  },

  deletePrompt: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/prompts/${name}`);
  },
};

