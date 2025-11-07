# 前端架构设计文档

本文档描述了 Nexus Web 前端项目的架构设计，参考后端分层架构模式进行组织。

## 架构概览

前端采用分层架构，各层职责清晰，便于维护和扩展：

```
┌─────────────────────────────────────┐
│          Pages (页面层)              │
│   Dashboard, Chat, Adapters...      │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│        Store (状态管理层)            │
│   adapters, routing, flags...       │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│        Service (业务逻辑层)           │
│   业务逻辑、数据验证、错误处理        │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│         API (接口层)                 │
│   按模块拆分的 API 客户端            │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│    Utils & Constants (工具层)       │
│   工具函数、常量定义、标签映射        │
└─────────────────────────────────────┘
```

## 目录结构

```
src/
├── api/                    # API 接口层
│   ├── base.ts           # Axios 基础配置和通用方法
│   ├── services/         # 按模块拆分的 API 服务
│   │   ├── health.ts     # 健康检查
│   │   ├── invoke.ts     # 模型调用
│   │   ├── adapters.ts   # 适配器管理
│   │   ├── routing.ts    # 路由规则
│   │   ├── flags.ts      # 功能标志
│   │   ├── prompts.ts    # 提示词
│   │   └── config.ts     # 配置管理
│   ├── index.ts          # 统一导出
│   └── client.ts         # 向后兼容（已废弃）
│
├── services/              # 业务逻辑层
│   ├── adapters.service.ts
│   ├── routing.service.ts
│   ├── flags.service.ts
│   ├── prompts.service.ts
│   ├── config.service.ts
│   └── index.ts
│
├── store/                 # 状态管理层
│   ├── adapters.store.ts
│   ├── routing.store.ts
│   ├── flags.store.ts
│   ├── prompts.store.ts
│   ├── health.store.ts
│   └── index.ts           # 统一导出和向后兼容
│
├── types/                 # 类型定义层
│   ├── api.ts            # API 响应类型
│   ├── adapters.ts       # 适配器类型
│   ├── routing.ts        # 路由规则类型
│   ├── flags.ts          # 功能标志类型
│   ├── prompts.ts        # 提示词类型
│   ├── invoke.ts         # 模型调用类型
│   ├── config.ts         # 配置类型
│   └── index.ts          # 统一导出
│
├── constants/             # 常量定义层
│   ├── routing.ts        # 路由规则常量（策略映射、说明）
│   ├── flags.ts          # 功能标志常量（状态映射、颜色）
│   ├── adapters.ts       # 适配器常量（状态映射、颜色）
│   └── index.ts          # 统一导出
│
├── utils/                 # 工具函数层
│   ├── error.ts          # 错误处理
│   ├── format.ts         # 格式化工具
│   ├── validation.ts     # 验证工具
│   ├── labels.ts         # 标签映射工具
│   └── index.ts
│
├── components/            # 公共组件
│   └── Layout.tsx
│
├── pages/                # 页面组件
│   ├── Dashboard.tsx
│   ├── Chat.tsx
│   ├── Adapters.tsx
│   ├── RoutingRules.tsx
│   ├── FeatureFlags.tsx
│   ├── Prompts.tsx
│   └── Config.tsx
│
└── hooks/                # React Hooks
    └── useInvoke.ts
```

## 各层说明

### 1. API 层 (`src/api/`)

**职责**：封装 HTTP 请求，与后端 API 交互

- **base.ts**: 配置 Axios 实例，定义通用请求方法
- **services/**: 按后端模块拆分 API 服务
  - 每个服务文件对应一个后端模块
  - 提供该模块的所有 API 方法

**特点**：
- 统一的错误处理
- 统一的响应格式处理
- 支持请求/响应拦截器

### 2. Service 层 (`src/services/`)

**职责**：封装业务逻辑，处理数据转换和验证

- 每个服务类对应一个业务模块
- 提供业务方法（如 `save`, `delete`, `validate`）
- 内部调用 API 层
- 处理业务规则和数据验证

**优势**：
- 业务逻辑集中管理
- 便于单元测试
- 可复用性强

### 3. Store 层 (`src/store/`)

**职责**：管理全局状态，使用 Zustand

- 每个 store 对应一个业务模块
- 管理该模块的数据、加载状态、错误状态
- 提供数据获取和刷新方法

**特点**：
- 模块化状态管理
- 类型安全
- 支持按需使用

### 4. Types 层 (`src/types/`)

**职责**：定义 TypeScript 类型

- 按模块拆分类型定义
- 统一导出，便于使用
- 与后端 API 类型保持一致

### 5. Constants 层 (`src/constants/`)

**职责**：定义全局常量

- 按模块拆分常量定义
- 统一管理标签映射、颜色配置等
- 避免硬编码和重复定义

**示例**：
- `routing.ts`: 路由策略的中英文映射和说明
- `flags.ts`: 功能标志状态的映射和颜色
- `adapters.ts`: 适配器状态的映射和颜色

### 6. Utils 层 (`src/utils/`)

**职责**：提供通用工具函数

- **error.ts**: 错误处理和格式化
- **format.ts**: 数据格式化（数字、货币、日期等）
- **validation.ts**: 数据验证工具
- **labels.ts**: 标签和颜色映射工具函数

### 7. Pages 层 (`src/pages/`)

**职责**：页面组件，用户界面

- 使用 Store 获取数据
- 使用 Service 执行业务操作
- 使用 Utils 进行数据处理
- 使用 Constants 获取常量配置

## 数据流

```
用户操作
  ↓
页面组件 (Pages)
  ↓
业务逻辑 (Service)
  ↓
API 调用 (API)
  ↓
后端服务

响应数据
  ↓
API 层处理
  ↓
Service 层转换
  ↓
Store 更新状态
  ↓
页面组件重新渲染
```

## 使用示例

### 在页面组件中使用

```typescript
import { useAdaptersStore } from '../store';
import { adaptersServiceInstance } from '../services';
import { formatApiError, getAdapterStatusLabel, getAdapterStatusColor } from '../utils';

export default function AdaptersPage() {
  const { adapters, loading, fetchAdapters } = useAdaptersStore();

  const handleSave = async (config: AdapterConfig) => {
    try {
      // 使用 Service 层进行业务操作
      await adaptersServiceInstance.save(config);
      message.success('保存成功');
      // 刷新数据
      await fetchAdapters();
    } catch (error) {
      // 使用 Utils 格式化错误
      message.error(formatApiError(error));
    }
  };

  return (
    <Table
      dataSource={adapters}
      columns={[
        {
          title: '状态',
          dataIndex: 'enabled',
          render: (enabled: boolean) => (
            <Tag color={getAdapterStatusColor(enabled)}>
              {getAdapterStatusLabel(enabled)}
            </Tag>
          ),
        },
      ]}
    />
  );
}
```

## 向后兼容

为了保持向后兼容，我们保留了以下内容：

1. **`src/api/client.ts`**: 重新导出新的 `nexusApi` 对象
2. **`src/store/index.ts`**: 提供 `useAppStore` hook，兼容旧的代码

## 优势

1. **模块化**: 按功能模块拆分，职责清晰
2. **可维护性**: 代码组织清晰，易于定位和修改
3. **可扩展性**: 新增功能只需添加对应模块的文件
4. **类型安全**: 完整的 TypeScript 类型定义
5. **可测试性**: 各层独立，便于单元测试
6. **一致性**: 统一的错误处理和数据处理方式
7. **常量集中**: 所有硬编码常量统一管理，避免重复
8. **国际化友好**: 标签映射便于后续支持多语言

## 最佳实践

1. **API 层**: 只负责 HTTP 请求，不处理业务逻辑
2. **Service 层**: 封装业务逻辑，不直接操作 UI
3. **Store 层**: 只管理状态，不包含业务逻辑
4. **Constants 层**: 所有硬编码常量集中管理，按模块分类
5. **Utils 层**: 提供纯函数工具，无副作用
6. **Pages 层**: 只负责 UI 展示和用户交互
7. **避免重复**: 使用通用工具函数和常量，避免代码重复

## 关键特性

### 1. 常量集中管理

所有硬编码的标签、颜色、配置都在 `constants/` 中统一管理：

```typescript
// constants/routing.ts
export const ROUTING_STRATEGY_LABELS = {
  round_robin: '轮询',
  random: '随机',
  // ...
};

// 在页面中使用
import { getRoutingStrategyLabel } from '../utils';
<Tag>{getRoutingStrategyLabel(strategy)}</Tag>
```

### 2. 智能响应处理

`apiRequest` 会自动识别不同的响应格式：

- 标准格式：`{ status: "ok", data: {...} }` → 自动提取 `data`
- 直接数据：数组或对象 → 直接返回

### 3. 字段自动映射

提示词的 `template`（后端）↔ `content`（前端）自动转换：

```typescript
// 前端发送
reloadPrompt({ name: 'test', content: '...' })
// 自动转换为
{ name: 'test', template: '...', enabled: true }
```

### 4. useEffect 优化

所有页面组件的数据获取使用空依赖数组，避免重复调用：

```typescript
useEffect(() => {
  fetchAdapters();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []); // 只在组件挂载时执行一次
```

## 后续改进

- [ ] 添加请求缓存机制
- [ ] 添加请求重试机制
- [ ] 添加请求日志记录
- [ ] 优化错误处理机制
- [ ] 添加单元测试
- [ ] 添加 E2E 测试
- [ ] 支持国际化（i18n）
- [ ] 添加主题切换功能

