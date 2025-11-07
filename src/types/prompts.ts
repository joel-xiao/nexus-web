// 提示词相关类型
export interface Prompt {
  name: string;
  content: string;
  variables?: string[];
}

export interface CreatePromptRequest {
  name: string;
  content: string;
}



