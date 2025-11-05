import { useState } from 'react';
import { nexusApi } from '../api/client';
import type { InvokeRequest, InvokeResponse } from '../types';

export function useInvoke() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const invoke = async (request: InvokeRequest): Promise<InvokeResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const result = await nexusApi.invokeModel(request);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '调用失败';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { invoke, loading, error };
}

