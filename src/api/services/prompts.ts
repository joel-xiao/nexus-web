import { apiGet, apiPut, apiDelete } from '../base';
import type { Prompt, CreatePromptRequest, ApiResponse } from '../../types';

interface ReloadPromptRequest {
  name: string;
  template: string;
  enabled: boolean;
}

interface BackendPrompt {
  name: string;
  template?: string;
  content?: string;
  enabled?: boolean;
}

export const promptsService = {
  listPrompts: async (): Promise<Prompt[]> => {
    const result = await apiGet<{ prompts: BackendPrompt[] } | BackendPrompt[]>('/api/config/prompts');
    let promptsList: BackendPrompt[] = [];
    
    if (Array.isArray(result)) {
      promptsList = result;
    } else if (result && 'prompts' in result && Array.isArray(result.prompts)) {
      promptsList = result.prompts;
    }
    
    return promptsList.map((item: BackendPrompt) => ({
      name: item.name,
      content: item.template || item.content || '',
      variables: undefined,
    }));
  },

  getPrompt: async (name: string): Promise<Prompt> => {
    const result = await apiGet<{ prompt: BackendPrompt }>(`/api/config/prompts/${name}`);
    const backendPrompt = result.prompt || (result as unknown as BackendPrompt);
    
    return {
      name: backendPrompt.name,
      content: backendPrompt.template || backendPrompt.content || '',
      variables: undefined,
    };
  },

  reloadPrompt: async (prompt: CreatePromptRequest): Promise<ApiResponse> => {
    const backendRequest: ReloadPromptRequest = {
      name: prompt.name,
      template: prompt.content,
      enabled: true,
    };
    return apiPut<ApiResponse>('/api/config/reload/prompt', backendRequest);
  },

  deletePrompt: async (name: string): Promise<ApiResponse> => {
    return apiDelete<ApiResponse>(`/api/config/prompts/${name}`);
  },
};

