/**
 * 错误处理工具函数
 */

/**
 * 从错误对象中提取错误消息
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return '发生未知错误';
}

/**
 * 格式化 API 错误消息
 */
export function formatApiError(error: unknown): string {
  const message = getErrorMessage(error);
  
  // 可以根据错误类型进行更详细的格式化
  if (message.includes('Network Error') || message.includes('timeout')) {
    return '网络连接失败，请检查网络设置';
  }
  
  if (message.includes('404')) {
    return '请求的资源不存在';
  }
  
  if (message.includes('403')) {
    return '没有权限访问该资源';
  }
  
  if (message.includes('500')) {
    return '服务器内部错误，请稍后重试';
  }
  
  return message || '操作失败，请稍后重试';
}



