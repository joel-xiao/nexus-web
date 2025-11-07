import { apiGet, apiPost } from '../base';
import type { ConfigExport, ApiResponse } from '../../types';

interface ConfigExportResponse {
  data?: ConfigExport;
}

export const configService = {
  exportConfig: async (): Promise<ConfigExport> => {
    const result = await apiGet<ConfigExport | ConfigExportResponse>('/api/config/export');
    if ('data' in result && result.data) {
      return result.data;
    }
    return (result as ConfigExport) || {};
  },

  importConfig: async (config: ConfigExport): Promise<ApiResponse> => {
    return apiPost<ApiResponse>('/api/config/import', config);
  },
};

