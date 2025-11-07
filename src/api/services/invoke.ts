import { apiPost } from '../base';
import type { InvokeRequest, InvokeResponse } from '../../types';

export const invokeService = {
  invokeModel: async (request: InvokeRequest): Promise<InvokeResponse> => {
    // 后端返回格式: { status: "ok", data: { result: string, tasks: string[], adapter_used: string } }
    // apiRequest 会自动提取 data 字段
    return apiPost<InvokeResponse>('/api/invoke', request);
  },
};



