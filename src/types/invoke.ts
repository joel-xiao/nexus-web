// 模型调用相关类型
export interface InvokeRequest {
  input: string;
  adapter?: string;
  user_id?: string;
}

export interface InvokeResponse {
  result: string;
  tasks: string[];
  adapter_used: string;
}



