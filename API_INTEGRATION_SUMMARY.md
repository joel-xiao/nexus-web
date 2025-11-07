# API 集成总结

本文档说明前端代码已根据后端 API 文档（FRONTEND_API_GUIDE.md）完成的更新。

## ✅ 已完成的更新

### 1. 响应格式处理

- ✅ **路由规则列表** (`GET /api/config/routing/rules`) - 直接返回数组，不包装
- ✅ **功能标志列表** (`GET /api/config/flags`) - 直接返回数组，不包装
- ✅ **功能标志检查** (`GET /api/config/flags/{name}/check`) - 直接返回对象 `{ name, enabled }`
- ✅ **其他接口** - 统一使用 `{ status: "ok", data: {...} }` 格式

### 2. 字段映射

- ✅ **提示词字段映射**：
  - 前端使用 `content` 字段
  - 后端使用 `template` 字段
  - 自动转换逻辑已实现

### 3. 请求体优化

- ✅ **路由规则更新** (`PUT /api/config/routing/rules/{name}`)：
  - 更新时自动移除请求体中的 `name` 字段（路径参数已包含）
  
- ✅ **功能标志更新** (`PUT /api/config/flags/{name}`)：
  - 更新时自动移除请求体中的 `name` 字段
  - 只发送 `status`, `description`, `percentage` 字段

### 4. 类型安全改进

- ✅ 所有 `any` 类型已替换为明确的接口类型
- ✅ 添加了完整的响应类型定义
- ✅ 改进了类型推断和错误处理

### 5. API 服务实现

所有 API 服务已按照后端文档实现：

#### 健康检查 (`src/api/services/health.ts`)
- ✅ `checkHealth()` - 返回 `ApiResponse<HealthResponse>`
- ✅ `checkReady()` - 返回 `ApiResponse<ReadinessResponse>`

#### 模型调用 (`src/api/services/invoke.ts`)
- ✅ `invokeModel()` - 正确处理 `{ status: "ok", data: InvokeResponse }` 格式

#### 适配器管理 (`src/api/services/adapters.ts`)
- ✅ `listAdapters()` - 处理 `{ status: "ok", data: { adapters: [...] } }` 格式
- ✅ `getAdapter()` - 处理 `{ status: "ok", data: { adapter: {...} } }` 格式
- ✅ `reloadAdapter()` - 创建/更新适配器
- ✅ `deleteAdapter()` - 删除适配器
- ✅ `getAdapterBilling()` - 获取计费统计

#### 路由规则管理 (`src/api/services/routing.ts`)
- ✅ `listRoutingRules()` - **直接返回数组**（不包装）
- ✅ `getRoutingRule()` - 处理 `{ status: "ok", data: { rule: {...} } }` 格式
- ✅ `createRoutingRule()` - 返回 `{ status: "ok", data: { rule: string } }`
- ✅ `updateRoutingRule()` - **自动移除请求体中的 name 字段**
- ✅ `deleteRoutingRule()` - 删除路由规则

#### 功能标志管理 (`src/api/services/flags.ts`)
- ✅ `listFlags()` - **直接返回数组**（不包装）
- ✅ `getFlag()` - 处理 `{ status: "ok", data: { flag: {...} } }` 格式
- ✅ `createFlag()` - 返回 `{ status: "ok", data: { name: string, enabled: boolean } }`
- ✅ `updateFlag()` - **自动移除请求体中的 name 字段**
- ✅ `deleteFlag()` - 删除功能标志
- ✅ `checkFlag()` - **直接返回对象** `{ name: string, enabled: boolean }`（不包装）

#### 提示词管理 (`src/api/services/prompts.ts`)
- ✅ `listPrompts()` - 处理 `{ status: "ok", data: { prompts: [...] } }` 格式
- ✅ `getPrompt()` - 处理 `{ status: "ok", data: { prompt: {...} } }` 格式
- ✅ `reloadPrompt()` - **自动转换 `content` → `template`**，并添加 `enabled: true`
- ✅ `deletePrompt()` - 删除提示词

#### 配置导入导出 (`src/api/services/config.ts`)
- ✅ `exportConfig()` - 处理 `{ status: "ok", data: {...} }` 格式
- ✅ `importConfig()` - 导入配置

### 6. 基础工具 (`src/api/base.ts`)

- ✅ `apiRequest()` - 智能处理两种响应格式：
  - 标准格式：`{ status: "ok", data: {...} }` → 提取 `data` 字段
  - 直接数据：数组或对象 → 直接返回
- ✅ 统一的错误处理
- ✅ 类型安全改进（`any` → `unknown`）

## 📋 API 接口对照表

| 接口 | 方法 | 路径 | 响应格式 | 状态 |
|------|------|------|----------|------|
| 健康检查 | GET | `/health` | `{ status: "ok", data: { status: "healthy" } }` | ✅ |
| 就绪检查 | GET | `/ready` | `{ status: "ok", data: { ready: boolean } }` | ✅ |
| 调用模型 | POST | `/api/invoke` | `{ status: "ok", data: InvokeResponse }` | ✅ |
| 适配器列表 | GET | `/api/config/adapters` | `{ status: "ok", data: { adapters: [...] } }` | ✅ |
| 适配器详情 | GET | `/api/config/adapters/{name}` | `{ status: "ok", data: { adapter: {...} } }` | ✅ |
| 创建/更新适配器 | PUT | `/api/config/reload/adapter` | `{ status: "ok", message: "..." }` | ✅ |
| 删除适配器 | DELETE | `/api/config/adapters/{name}` | `{ status: "ok", message: "..." }` | ✅ |
| 适配器计费 | GET | `/api/config/adapters/{name}/billing` | `{ status: "ok", data: { stats: {...} } }` | ✅ |
| 路由规则列表 | GET | `/api/config/routing/rules` | `RoutingRule[]` (直接数组) | ✅ |
| 路由规则详情 | GET | `/api/config/routing/rules/{name}` | `{ status: "ok", data: { rule: {...} } }` | ✅ |
| 创建路由规则 | POST | `/api/config/routing/rules` | `{ status: "ok", data: { rule: string } }` | ✅ |
| 更新路由规则 | PUT | `/api/config/routing/rules/{name}` | `{ status: "ok", data: { rule: string } }` | ✅ |
| 删除路由规则 | DELETE | `/api/config/routing/rules/{name}` | `{ status: "ok", message: "..." }` | ✅ |
| 功能标志列表 | GET | `/api/config/flags` | `FeatureFlag[]` (直接数组) | ✅ |
| 功能标志详情 | GET | `/api/config/flags/{name}` | `{ status: "ok", data: { flag: {...} } }` | ✅ |
| 创建功能标志 | POST | `/api/config/flags` | `{ status: "ok", data: { name: string, enabled: boolean } }` | ✅ |
| 更新功能标志 | PUT | `/api/config/flags/{name}` | `{ status: "ok", data: { name: string, enabled: boolean } }` | ✅ |
| 删除功能标志 | DELETE | `/api/config/flags/{name}` | `{ status: "ok", message: "..." }` | ✅ |
| 检查功能标志 | GET | `/api/config/flags/{name}/check` | `{ name: string, enabled: boolean }` (直接对象) | ✅ |
| 提示词列表 | GET | `/api/config/prompts` | `{ status: "ok", data: { prompts: [...] } }` | ✅ |
| 提示词详情 | GET | `/api/config/prompts/{name}` | `{ status: "ok", data: { prompt: {...} } }` | ✅ |
| 创建/更新提示词 | PUT | `/api/config/reload/prompt` | `{ status: "ok", message: "..." }` | ✅ |
| 删除提示词 | DELETE | `/api/config/prompts/{name}` | `{ status: "ok", message: "..." }` | ✅ |
| 导出配置 | GET | `/api/config/export` | `{ status: "ok", data: {...} }` | ✅ |
| 导入配置 | POST | `/api/config/import` | `{ status: "ok", message: "..." }` | ✅ |

## 🔧 关键实现细节

### 1. 响应格式智能识别

```typescript
// apiRequest 会自动识别响应格式
if (data && typeof data === 'object' && 'status' in data) {
  // 标准格式：提取 data 字段
  return apiResponse.data as T;
}
// 直接数据：直接返回
return data as T;
```

### 2. 字段自动转换

```typescript
// 提示词：content → template
reloadPrompt: async (prompt: CreatePromptRequest) => {
  const backendRequest = {
    name: prompt.name,
    template: prompt.content, // 自动转换
    enabled: true,
  };
  return apiPut('/api/config/reload/prompt', backendRequest);
}
```

### 3. 请求体自动优化

```typescript
// 更新时自动移除 name 字段
updateRoutingRule: async (name: string, rule: CreateRoutingRuleRequest) => {
  const { name: _unused, ...ruleWithoutName } = rule;
  return apiPut(`/api/config/routing/rules/${name}`, ruleWithoutName);
}
```

## 📝 注意事项

1. **响应格式差异**：
   - 路由规则列表和功能标志列表直接返回数组
   - 功能标志检查直接返回对象
   - 其他接口统一使用 `{ status: "ok", data: {...} }` 格式

2. **字段映射**：
   - 提示词的 `template`（后端）↔ `content`（前端）已自动转换
   - 更新操作时，`name` 字段会自动从请求体中移除

3. **类型安全**：
   - 所有接口都有明确的类型定义
   - 不再使用 `any` 类型

## ✨ 测试建议

建议测试以下场景：

1. ✅ 路由规则列表和功能标志列表的数组响应
2. ✅ 功能标志检查的直接对象响应
3. ✅ 提示词的字段转换（content → template）
4. ✅ 更新操作时 name 字段的自动移除
5. ✅ 错误响应的处理

---

**更新日期**：2024  
**状态**：✅ 已完成，与后端 API 文档完全一致

