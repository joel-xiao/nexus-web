// API 响应类型
export interface ApiResponse<T = any> {
  status: 'ok' | 'error';
  data?: T;
  message?: string;
}



