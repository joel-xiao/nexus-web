/**
 * 格式化工具函数
 */

/**
 * 格式化数字（添加千分位分隔符）
 */
export function formatNumber(num: number | undefined | null): string {
  if (num === undefined || num === null) {
    return '0';
  }
  return num.toLocaleString('zh-CN');
}

/**
 * 格式化货币（保留指定位数小数）
 */
export function formatCurrency(amount: number | undefined | null, decimals: number = 4): string {
  if (amount === undefined || amount === null) {
    return '0.0000';
  }
  return `$${amount.toFixed(decimals)}`;
}

/**
 * 格式化日期时间
 */
export function formatDateTime(date: Date | string | undefined | null): string {
  if (!date) {
    return '-';
  }
  const d = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(d.getTime())) {
    return '-';
  }
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * 截断文本
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + '...';
}

/**
 * 格式化文件大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}



