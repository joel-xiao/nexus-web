import { apiPost } from '../base';
import type { InvokeRequest, InvokeResponse } from '../../types';

export const invokeService = {
  invokeModel: async (request: InvokeRequest): Promise<InvokeResponse> => {
    return apiPost<InvokeResponse>('/api/invoke', request);
  },
};



