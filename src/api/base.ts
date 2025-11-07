import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import type { ApiResponse } from '../types';

// 在开发环境中，如果没有设置 VITE_API_BASE_URL，使用相对路径以利用 Vite 代理
// 在生产环境中，使用环境变量或默认值
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 
  (import.meta.env.DEV ? '' : 'http://localhost:3000');

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 可以在这里添加认证 token 等
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
apiClient.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const data = response.data;
    if (data.status === 'error') {
      return Promise.reject(new Error(data.message || '请求失败'));
    }
    return response;
  },
  (error) => {
    if (error.response?.data?.message) {
      return Promise.reject(new Error(error.response.data.message));
    }
    if (error.message) {
      return Promise.reject(new Error(error.message));
    }
    return Promise.reject(new Error('网络错误，请稍后重试'));
  }
);

// 通用 API 请求方法
export async function apiRequest<T>(
  config: AxiosRequestConfig
): Promise<T> {
  const response = await apiClient.request<ApiResponse<T> | T>(config);
  const data = response.data;
  
  // 如果响应已经是 ApiResponse 格式（有 status 字段）
  if (data && typeof data === 'object' && 'status' in data) {
    const apiResponse = data as ApiResponse<T>;
    // 如果 status 是 error，已经在拦截器中处理了
    // 这里返回 data 字段
    if (apiResponse.data !== undefined) {
      return apiResponse.data as T;
    }
    // 如果没有 data 字段，返回整个响应（可能是包装后的对象）
    return apiResponse as unknown as T;
  }
  
  // 如果响应直接是数据（如数组），直接返回
  return data as T;
}

// GET 请求
export async function apiGet<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  return apiRequest<T>({ ...config, method: 'GET', url });
}

// POST 请求
export async function apiPost<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  return apiRequest<T>({ ...config, method: 'POST', url, data });
}

// PUT 请求
export async function apiPut<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  return apiRequest<T>({ ...config, method: 'PUT', url, data });
}

// DELETE 请求
export async function apiDelete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  return apiRequest<T>({ ...config, method: 'DELETE', url });
}

