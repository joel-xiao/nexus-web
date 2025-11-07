# Nexus Web 开发指南

> **供 AI 开发助手使用的完整项目文档**  
> 本文档包含项目架构、开发规范、API 说明和常见问题解决方案

---

## 📋 项目概览

**项目名称**: Nexus Web  
**项目类型**: 多模型 LLM 统一网关前端管理界面  
**技术栈**: React 18 + TypeScript + Vite + Ant Design 5 + Zustand  
**后端地址**: http://localhost:3000  
**前端地址**: http://localhost:5173

---

## 🏗️ 架构设计

### 分层架构

```
Pages (页面层) → Store (状态管理) → Service (业务逻辑) → API (接口) → Utils & Constants
```

### 目录结构

```
src/
├── api/                      # API 接口层
│   ├── base.ts              # Axios 配置和通用方法
│   ├── services/            # 按模块拆分的 API
│   │   ├── health.ts        # 健康检查
│   │   ├── invoke.ts        # 模型调用
│   │   ├── adapters.ts      # 适配器管理
│   │   ├── routing.ts       # 路由规则
│   │   ├── flags.ts         # 功能标志
│   │   ├── prompts.ts       # 提示词
│   │   └── config.ts        # 配置管理
│   ├── index.ts             # 统一导出
│   └── client.ts            # 向后兼容
│
├── services/                # 业务逻辑层
│   ├── adapters.service.ts
│   ├── routing.service.ts
│   ├── flags.service.ts
│   ├── prompts.service.ts
│   ├── config.service.ts
│   └── index.ts
│
├── store/                   # 状态管理层 (Zustand)
│   ├── adapters.store.ts
│   ├── routing.store.ts
│   ├── flags.store.ts
│   ├── prompts.store.ts
│   ├── health.store.ts
│   └── index.ts             # 统一导出
│
├── types/                   # TypeScript 类型
│   ├── api.ts
│   ├── adapters.ts
│   ├── routing.ts
│   ├── flags.ts
│   ├── prompts.ts
│   ├── invoke.ts
│   ├── config.ts
│   └── index.ts
│
├── constants/               # 常量定义
│   ├── routing.ts          # 路由策略映射
│   ├── flags.ts            # 功能标志常量
│   ├── adapters.ts         # 适配器常量
│   └── index.ts
│
├── utils/                   # 工具函数
│   ├── error.ts            # 错误处理
│   ├── format.ts           # 格式化
│   ├── validation.ts       # 验证
│   ├── labels.ts           # 标签映射
│   └── index.ts
│
├── components/              # 公共组件
│   └── Layout.tsx          # 主布局
│
├── pages/                  # 页面组件
│   ├── Dashboard.tsx       # 仪表盘
│   ├── Chat.tsx           # 聊天界面
│   ├── Adapters.tsx       # 适配器管理
│   ├── RoutingRules.tsx   # 路由规则
│   ├── FeatureFlags.tsx   # 功能标志
│   ├── Prompts.tsx        # 提示词
│   └── Config.tsx         # 配置管理
│
└── hooks/                  # React Hooks
    └── useInvoke.ts       # 模型调用 Hook
```

---

## 🎯 核心概念

### 1. API 层职责

**只负责 HTTP 请求，不处理业务逻辑**

```typescript
// src/api/services/adapters.ts
export const adaptersService = {
  listAdapters: async (): Promise<AdapterConfig[]> => {
    const result = await apiGet<AdaptersListResponse>('/api/config/adapters');
    return Array.isArray(result) ? result : result.adapters;
  },
};
```

### 2. Service 层职责

**封装业务逻辑、数据验证**

```typescript
// src/services/adapters.service.ts
export class AdaptersService {
  async save(config: AdapterConfig): Promise<void> {
    await adaptersService.reloadAdapter(config);
  }
  
  validate(config: Partial<AdapterConfig>): { valid: boolean; errors: string[] } {
    // 验证逻辑
  }
}
```

### 3. Store 层职责

**管理全局状态**

```typescript
// src/store/adapters.store.ts
export const useAdaptersStore = create<AdaptersState>((set) => ({
  adapters: [],
  loading: false,
  fetchAdapters: async () => {
    set({ loading: true });
    const adapters = await adaptersServiceInstance.getAll();
    set({ adapters, loading: false });
  },
}));
```

### 4. Constants 层

**集中管理常量，按模块分类**

```typescript
// src/constants/routing.ts
export const ROUTING_STRATEGY_LABELS: Record<string, string> = {
  round_robin: '轮询',
  random: '随机',
  // ...
};
```

### 5. Utils 层

**提供纯函数工具**

```typescript
// src/utils/labels.ts
export function getRoutingStrategyLabel(strategy: string): string {
  return ROUTING_STRATEGY_LABELS[strategy] || strategy;
}
```

---

## 📝 开发规范

### 1. 添加新功能模块

假设要添加"日志管理"功能：

#### 步骤 1: 定义类型
```typescript
// src/types/logs.ts
export interface Log {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  message: string;
}

export interface CreateLogRequest {
  level: string;
  message: string;
}
```

#### 步骤 2: 创建 API 服务
```typescript
// src/api/services/logs.ts
import { apiGet, apiPost } from '../base';
import type { Log, ApiResponse } from '../../types';

export const logsService = {
  listLogs: async (): Promise<Log[]> => {
    return apiGet<Log[]>('/api/logs');
  },
  
  createLog: async (log: CreateLogRequest): Promise<ApiResponse> => {
    return apiPost<ApiResponse>('/api/logs', log);
  },
};
```

#### 步骤 3: 创建 Service 层
```typescript
// src/services/logs.service.ts
import { logsService } from '../api/services/logs';
import type { Log } from '../types';

export class LogsService {
  async getAll(): Promise<Log[]> {
    return logsService.listLogs();
  }
}

export const logsServiceInstance = new LogsService();
```

#### 步骤 4: 创建 Store
```typescript
// src/store/logs.store.ts
import { create } from 'zustand';
import { logsServiceInstance } from '../services';
import type { Log } from '../types';

interface LogsState {
  logs: Log[];
  loading: boolean;
  fetchLogs: () => Promise<void>;
}

export const useLogsStore = create<LogsState>((set) => ({
  logs: [],
  loading: false,
  fetchLogs: async () => {
    set({ loading: true });
    const logs = await logsServiceInstance.getAll();
    set({ logs, loading: false });
  },
}));
```

#### 步骤 5: 创建页面组件
```typescript
// src/pages/Logs.tsx
import { useEffect } from 'react';
import { Table } from 'antd';
import { useLogsStore } from '../store';

export default function Logs() {
  const { logs, loading, fetchLogs } = useLogsStore();
  
  useEffect(() => {
    fetchLogs();
  }, []);
  
  return <Table dataSource={logs} loading={loading} />;
}
```

#### 步骤 6: 添加路由
```typescript
// src/App.tsx
import Logs from './pages/Logs';

<Route path="logs" element={<Logs />} />
```

#### 步骤 7: 更新导出
```typescript
// src/api/index.ts
export { logsService } from './services/logs';

// src/services/index.ts
export { LogsService, logsServiceInstance } from './logs.service';

// src/store/index.ts
export { useLogsStore } from './logs.store';

// src/types/index.ts
export * from './logs';
```

### 2. 代码规范

#### 命名规范
- **文件名**: 小驼峰或 kebab-case
- **组件**: 大驼峰 (PascalCase)
- **函数/变量**: 小驼峰 (camelCase)
- **常量**: 大写下划线 (UPPER_SNAKE_CASE)
- **类型/接口**: 大驼峰 (PascalCase)

#### TypeScript 规范
```typescript
// ✅ 好的实践
const handleSubmit = async (values: CreateRequest): Promise<void> => {
  try {
    await api.create(values);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : '操作失败';
    message.error(errorMessage);
  }
};

// ❌ 避免使用 any
const handleSubmit = async (values: any) => { ... }
```

#### useEffect 规范
```typescript
// ✅ 只在组件挂载时执行一次
useEffect(() => {
  fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

// ❌ 避免函数引用作为依赖
useEffect(() => {
  fetchData();
}, [fetchData]); // 可能导致无限循环
```

#### 错误处理规范
```typescript
// ✅ 统一错误处理
import { formatApiError } from '../utils';

try {
  await api.save(data);
  message.success('保存成功');
} catch (error) {
  message.error(formatApiError(error));
}
```

---

## 🔌 API 接口规范

### 统一响应格式

大部分接口返回：
```json
{
  "status": "ok" | "error",
  "data": <数据>,
  "message": "消息（可选）"
}
```

**特殊情况**（直接返回数据，不包装）：
- `GET /api/config/routing/rules` - 直接返回数组
- `GET /api/config/flags` - 直接返回数组
- `GET /api/config/flags/{name}/check` - 直接返回对象

### 字段映射

| 前端字段 | 后端字段 | 说明 |
|---------|---------|------|
| `content` | `template` | 提示词内容（自动转换） |

### 完整 API 列表

#### 健康检查
- `GET /health` - 健康检查
- `GET /ready` - 就绪检查

#### 模型调用
- `POST /api/invoke` - 调用模型

#### 适配器管理
- `GET /api/config/adapters` - 获取列表
- `GET /api/config/adapters/{name}` - 获取详情
- `PUT /api/config/reload/adapter` - 创建/更新
- `DELETE /api/config/adapters/{name}` - 删除
- `GET /api/config/adapters/{name}/billing` - 计费统计

#### 路由规则管理
- `GET /api/config/routing/rules` - 获取列表（直接返回数组）
- `GET /api/config/routing/rules/{name}` - 获取详情
- `POST /api/config/routing/rules` - 创建
- `PUT /api/config/routing/rules/{name}` - 更新
- `DELETE /api/config/routing/rules/{name}` - 删除

#### 功能标志管理
- `GET /api/config/flags` - 获取列表（直接返回数组）
- `GET /api/config/flags/{name}` - 获取详情
- `POST /api/config/flags` - 创建
- `PUT /api/config/flags/{name}` - 更新
- `DELETE /api/config/flags/{name}` - 删除
- `GET /api/config/flags/{name}/check` - 检查状态（直接返回对象）

#### 提示词管理
- `GET /api/config/prompts` - 获取列表
- `GET /api/config/prompts/{name}` - 获取详情
- `PUT /api/config/reload/prompt` - 创建/更新
- `DELETE /api/config/prompts/{name}` - 删除

#### 配置管理
- `GET /api/config/export` - 导出配置
- `POST /api/config/import` - 导入配置

---

## 💡 常用代码模式

### 1. 创建新页面组件

```typescript
import { useEffect } from 'react';
import { Table, Button, message } from 'antd';
import { useXxxStore } from '../store';
import { nexusApi } from '../api/client';

export default function XxxPage() {
  const { items, loading, fetchItems } = useXxxStore();
  
  useEffect(() => {
    fetchItems();
  }, []);
  
  const handleDelete = async (id: string) => {
    try {
      await nexusApi.deleteXxx(id);
      message.success('删除成功');
      fetchItems();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '删除失败';
      message.error(errorMessage);
    }
  };
  
  return (
    <Table
      dataSource={items}
      loading={loading}
      rowKey="id"
    />
  );
}
```

### 2. 使用常量和工具函数

```typescript
import { getRoutingStrategyLabel, getFeatureFlagStatusColor } from '../utils';

// 在 Table 列定义中
{
  title: '策略',
  dataIndex: 'strategy',
  render: (strategy: string) => (
    <Tag color="blue">
      {getRoutingStrategyLabel(strategy)}
    </Tag>
  ),
}
```

### 3. 表单提交模式

```typescript
const handleSubmit = async (values: CreateRequest) => {
  try {
    if (editingItem) {
      // 更新：移除 name 字段
      const { name: _, ...updateData } = values;
      await nexusApi.updateXxx(editingItem.name, updateData);
      message.success('更新成功');
    } else {
      // 创建：包含所有字段
      await nexusApi.createXxx(values);
      message.success('创建成功');
    }
    setModalVisible(false);
    form.resetFields();
    fetchItems();
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : '操作失败';
    message.error(errorMessage);
  }
};
```

---

## ⚙️ 关键实现细节

### 1. API 响应处理

`apiRequest` 会自动识别响应格式：

```typescript
// src/api/base.ts
export async function apiRequest<T>(config: AxiosRequestConfig): Promise<T> {
  const response = await apiClient.request(config);
  const data = response.data;
  
  // 如果是 { status: "ok", data: {...} } 格式，提取 data
  if (data && typeof data === 'object' && 'status' in data) {
    return apiResponse.data as T;
  }
  
  // 否则直接返回（如数组）
  return data as T;
}
```

### 2. 提示词字段自动转换

```typescript
// src/api/services/prompts.ts
reloadPrompt: async (prompt: CreatePromptRequest): Promise<ApiResponse> => {
  // 前端 content → 后端 template
  const backendRequest = {
    name: prompt.name,
    template: prompt.content,  // 自动转换
    enabled: true,
  };
  return apiPut('/api/config/reload/prompt', backendRequest);
}
```

### 3. 更新请求自动处理

```typescript
// src/api/services/routing.ts
updateRoutingRule: async (name: string, rule: UpdateRoutingRuleRequest) => {
  // 临时兼容：后端当前需要 name 字段
  const requestBody = { name, ...rule };
  return apiPut(`/api/config/routing/rules/${name}`, requestBody);
}
```

### 4. Store 组合模式

```typescript
// src/store/index.ts
export const useAppStore = () => {
  const adapters = useAdaptersStore();
  const routing = useRoutingStore();
  
  return {
    adapters: adapters.adapters,
    loadingAdapters: adapters.loading,
    fetchAdapters: adapters.fetchAdapters,
    // ...
  };
};
```

---

## 🚨 常见问题和解决方案

### 问题 1: 列表数据重复加载

**原因**: useEffect 依赖项包含函数引用，导致每次渲染都重新执行

**解决方案**:
```typescript
// ❌ 错误
useEffect(() => {
  fetchData();
}, [fetchData]);

// ✅ 正确
useEffect(() => {
  fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);
```

### 问题 2: 更新接口返回 422 错误

**原因**: 后端期望请求体包含 `name` 字段

**解决方案**: API 服务层已自动添加 name 字段
```typescript
// src/api/services/routing.ts (已处理)
const requestBody = { name, ...rule };
```

### 问题 3: 适配器列表无法显示

**原因**: 响应数据格式解析问题

**调试方法**:
1. 查看控制台 `🔍 适配器列表 - ...` 日志
2. 检查 `result` 是数组还是对象
3. 根据实际格式调整 `listAdapters` 方法

### 问题 4: TypeScript 类型错误

**常见错误**: `Cannot read properties of undefined`

**解决方案**: 使用可选链和默认值
```typescript
// ✅ 安全的访问
return result?.adapters || [];
return result.adapter || {} as AdapterConfig;
```

---

## 📚 类型定义参考

### 核心类型

```typescript
// API 响应
interface ApiResponse<T = any> {
  status: 'ok' | 'error';
  data?: T;
  message?: string;
}

// 适配器
interface AdapterConfig {
  name: string;
  api_key?: string;
  model?: string;
  base_url?: string;
  enabled: boolean;
}

// 路由规则
interface RoutingRule {
  name: string;
  strategy: RoutingStrategy;
  models: RoutingRuleModel[];
  priority?: number;
}

interface RoutingRuleModel {
  model_name: string;
  adapter_name: string;
  weight: number;
  enabled: boolean;
}

// 功能标志
interface FeatureFlag {
  name: string;
  status: 'enabled' | 'disabled' | 'gradual';
  description?: string;
  percentage?: number;
}

// 提示词
interface Prompt {
  name: string;
  content: string;  // 前端使用 content
  variables?: string[];
}

// 模型调用
interface InvokeRequest {
  input: string;
  adapter?: string;
  user_id?: string;
}

interface InvokeResponse {
  result: string;
  tasks: string[];
  adapter_used: string;
}
```

---

## 🎨 UI 组件规范

### 表格列定义模式

```typescript
const columns = [
  {
    title: '名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '状态',
    dataIndex: 'enabled',
    render: (enabled: boolean) => (
      <Tag color={getAdapterStatusColor(enabled)}>
        {getAdapterStatusLabel(enabled)}
      </Tag>
    ),
  },
  {
    title: '操作',
    key: 'action',
    render: (_: unknown, record: DataType) => (
      <Space>
        <Button type="link" onClick={() => handleEdit(record)}>编辑</Button>
        <Popconfirm title="确定删除？" onConfirm={() => handleDelete(record.id)}>
          <Button type="link" danger>删除</Button>
        </Popconfirm>
      </Space>
    ),
  },
];
```

### Modal 表单模式

```typescript
<Modal
  title={editing ? '编辑' : '创建'}
  open={modalVisible}
  onCancel={() => setModalVisible(false)}
  onOk={() => form.submit()}
>
  <Form form={form} layout="vertical" onFinish={handleSubmit}>
    <Form.Item name="name" label="名称" rules={[{ required: true }]}>
      <Input disabled={!!editing} />
    </Form.Item>
  </Form>
</Modal>
```

---

## 🔧 工具函数使用

### 错误处理
```typescript
import { formatApiError, getErrorMessage } from '../utils';

// 格式化 API 错误
message.error(formatApiError(error));

// 获取错误消息
const msg = getErrorMessage(error);
```

### 数据格式化
```typescript
import { formatNumber, formatCurrency, formatDateTime } from '../utils';

// 格式化数字
formatNumber(1000000)  // "1,000,000"

// 格式化货币
formatCurrency(0.002)  // "$0.0020"

// 格式化日期
formatDateTime(new Date())  // "2024/01/01 12:00:00"
```

### 标签映射
```typescript
import { 
  getRoutingStrategyLabel,
  getFeatureFlagStatusLabel,
  getAdapterStatusLabel 
} from '../utils';

<Tag>{getRoutingStrategyLabel('round_robin')}</Tag>  // "轮询"
```

---

## 🐛 调试技巧

### 1. 查看 API 请求/响应

控制台日志已内置：
- `🔍 适配器列表 - ...` - 适配器数据解析过程
- `更新路由规则 - ...` - 更新请求详情
- `Dashboard 数据: ...` - 仪表盘数据统计

### 2. 使用 React DevTools

安装 React DevTools 浏览器扩展，查看：
- 组件状态
- Props 传递
- 性能分析

### 3. 检查 Network 面板

查看实际的 HTTP 请求：
- Request Payload
- Response
- Status Code

---

## 📦 依赖管理

### 核心依赖

```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.5",
  "antd": "^5.28.0",
  "axios": "^1.13.1",
  "zustand": "^5.0.8",
  "recharts": "^3.3.0"
}
```

### 开发依赖

```json
{
  "typescript": "~5.9.3",
  "vite": "^7.1.7",
  "@vitejs/plugin-react": "^5.0.4",
  "eslint": "^9.36.0"
}
```

---

## 🚀 快速开始

### 开发环境

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问
# http://localhost:5173
```

### 生产构建

```bash
# 构建
npm run build

# 预览
npm run preview
```

### 环境变量

创建 `.env` 文件：
```bash
VITE_API_BASE_URL=http://localhost:3000
```

---

## 📖 重要提示（供 AI 使用）

### 添加新功能时的检查清单

- [ ] 在 `types/` 中定义类型
- [ ] 在 `api/services/` 中添加 API 方法
- [ ] 在 `services/` 中添加业务逻辑（可选）
- [ ] 在 `store/` 中添加状态管理（可选）
- [ ] 在 `constants/` 中添加常量（如需要）
- [ ] 在 `utils/` 中添加工具函数（如需要）
- [ ] 创建页面组件 `pages/`
- [ ] 在 `App.tsx` 中添加路由
- [ ] 更新各个 `index.ts` 导出

### 代码质量检查

- [ ] 所有函数都有类型定义
- [ ] 避免使用 `any` 类型
- [ ] 错误处理使用统一的工具函数
- [ ] 常量使用 constants/ 中的定义
- [ ] useEffect 依赖正确设置
- [ ] 无 ESLint 错误

### API 对接注意事项

1. **响应格式差异**
   - 路由规则和功能标志列表直接返回数组
   - 其他接口返回 `{ status, data, message }` 格式

2. **字段映射**
   - 提示词：`content` (前端) ↔ `template` (后端)

3. **更新接口**
   - 路径参数包含 name，但请求体也需要 name（后端当前实现）

4. **类型安全**
   - 所有 API 调用都有明确的返回类型
   - 使用类型守卫处理可选字段

---

## 📝 文件说明

### 重要文件

- `ARCHITECTURE.md` - 详细架构设计文档
- `README.md` - 项目简介和快速开始
- `DEV_GUIDE.md` (本文件) - 完整开发指南

### 配置文件

- `vite.config.ts` - Vite 配置（包含代理设置）
- `tsconfig.json` - TypeScript 配置
- `eslint.config.js` - ESLint 规则

---

**文档版本**: v1.0  
**最后更新**: 2024-11-07  
**维护者**: 前端团队

