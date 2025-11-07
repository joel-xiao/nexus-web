# Nexus Web API 文档

本文档基于前端页面实际需求整理，供后端开发参考。

## 统一响应格式

所有 API 响应应遵循以下格式：

```json
{
  "status": "ok" | "error",
  "data": <响应数据>,
  "message": "错误信息（仅当 status 为 error 时）"
}
```

**注意**：部分接口（如路由规则列表、功能标志列表）可能直接返回数组，不包装在 `{ status, data }` 中。

---

## 1. 健康检查

### 1.1 健康检查

**GET** `/health`

**说明**：检查服务是否正常运行

**响应**：
```json
{
  "status": "ok",
  "data": {
    "status": "healthy"
  }
}
```

### 1.2 就绪检查

**GET** `/ready`

**说明**：检查服务是否准备好接收请求

**响应**：
```json
{
  "status": "ok",
  "data": {
    "ready": true
  }
}
```

---

## 2. 适配器管理 (Adapters)

### 2.1 获取适配器列表

**GET** `/api/config/adapters`

**响应**：
```json
{
  "status": "ok",
  "data": {
    "adapters": [
      {
        "name": "openai",
        "api_key": "sk-...",
        "model": "gpt-4",
        "base_url": "https://api.openai.com/v1",
        "enabled": true
      }
    ]
  }
}
```

**字段说明**：
- `name` (string, required): 适配器名称
- `api_key` (string, optional): API 密钥
- `model` (string, optional): 模型名称
- `base_url` (string, optional): 基础 URL
- `enabled` (boolean, required): 是否启用

### 2.2 获取单个适配器

**GET** `/api/config/adapters/{name}`

**路径参数**：
- `name` (string): 适配器名称

**响应**：
```json
{
  "status": "ok",
  "data": {
    "adapter": {
      "name": "openai",
      "api_key": "sk-...",
      "model": "gpt-4",
      "base_url": "https://api.openai.com/v1",
      "enabled": true
    }
  }
}
```

### 2.3 创建/更新适配器

**PUT** `/api/config/reload/adapter`

**说明**：创建新适配器或更新现有适配器（热重载）

**请求体**：
```json
{
  "name": "openai",
  "api_key": "sk-...",
  "model": "gpt-4",
  "base_url": "https://api.openai.com/v1",
  "enabled": true
}
```

**响应**：
```json
{
  "status": "ok",
  "message": "Adapter openai reloaded and registered"
}
```

### 2.4 删除适配器

**DELETE** `/api/config/adapters/{name}`

**路径参数**：
- `name` (string): 适配器名称

**响应**：
```json
{
  "status": "ok",
  "message": "Adapter openai deleted"
}
```

### 2.5 获取适配器计费统计

**GET** `/api/config/adapters/{name}/billing`

**路径参数**：
- `name` (string): 适配器名称

**响应**：
```json
{
  "status": "ok",
  "data": {
    "stats": {
      "total_tokens": 1000000,
      "total_cost": 0.002,
      "requests": 500
    }
  }
}
```

**字段说明**：
- `total_tokens` (number, optional): 总 Token 数
- `total_cost` (number, optional): 总成本（美元）
- `requests` (number, optional): 请求次数

---

## 3. 路由规则管理 (Routing Rules)

### 3.1 获取路由规则列表

**GET** `/api/config/routing/rules`

**响应**：**直接返回数组，不包装在 `{ status, data }` 中**

```json
[
  {
    "name": "default_rule",
    "strategy": "round_robin",
    "models": [
      {
        "model_name": "gpt-4",
        "adapter_name": "openai",
        "weight": 1,
        "enabled": true
      }
    ],
    "priority": 100
  }
]
```

**字段说明**：
- `name` (string, required): 规则名称
- `strategy` (string, required): 路由策略，可选值：
  - `round_robin`: 轮询
  - `random`: 随机
  - `weighted`: 加权
  - `least_connections`: 最少连接
  - `user_based`: 基于用户
  - `hash_based`: 哈希
- `models` (array, required): 模型列表
  - `model_name` (string, required): 模型名称
  - `adapter_name` (string, required): 适配器名称
  - `weight` (number, required): 权重（≥1）
  - `enabled` (boolean, required): 是否启用
- `priority` (number, optional): 优先级（数字越小优先级越高）

### 3.2 获取单个路由规则

**GET** `/api/config/routing/rules/{name}`

**路径参数**：
- `name` (string): 规则名称

**响应**：
```json
{
  "status": "ok",
  "data": {
    "rule": {
      "name": "default_rule",
      "strategy": "round_robin",
      "models": [...],
      "priority": 100
    }
  }
}
```

### 3.3 创建路由规则

**POST** `/api/config/routing/rules`

**请求体**：
```json
{
  "name": "default_rule",
  "strategy": "round_robin",
  "models": [
    {
      "model_name": "gpt-4",
      "adapter_name": "openai",
      "weight": 1,
      "enabled": true
    }
  ],
  "priority": 100
}
```

**响应**：
```json
{
  "status": "ok",
  "data": {
    "rule": "default_rule"
  }
}
```

### 3.4 更新路由规则

**PUT** `/api/config/routing/rules/{name}`

**路径参数**：
- `name` (string): 规则名称

**请求体**：同创建路由规则

**响应**：
```json
{
  "status": "ok",
  "data": {
    "rule": "default_rule"
  }
}
```

### 3.5 删除路由规则

**DELETE** `/api/config/routing/rules/{name}`

**路径参数**：
- `name` (string): 规则名称

**响应**：
```json
{
  "status": "ok",
  "message": "Routing rule default_rule deleted"
}
```

---

## 4. 功能标志管理 (Feature Flags)

### 4.1 获取功能标志列表

**GET** `/api/config/flags`

**响应**：**直接返回数组，不包装在 `{ status, data }` 中**

```json
[
  {
    "name": "new_feature",
    "status": "enabled",
    "description": "新功能标志",
    "percentage": null
  },
  {
    "name": "beta_feature",
    "status": "gradual",
    "description": "Beta 功能",
    "percentage": 50
  }
]
```

**字段说明**：
- `name` (string, required): 标志名称
- `status` (string, required): 状态，可选值：
  - `enabled`: 启用
  - `disabled`: 禁用
  - `gradual`: 渐进式发布
- `description` (string, optional): 描述
- `percentage` (number, optional): 百分比（0-100），仅在 `status` 为 `gradual` 时有效

### 4.2 获取单个功能标志

**GET** `/api/config/flags/{name}`

**路径参数**：
- `name` (string): 标志名称

**响应**：
```json
{
  "status": "ok",
  "data": {
    "flag": {
      "name": "new_feature",
      "status": "enabled",
      "description": "新功能标志",
      "percentage": null
    }
  }
}
```

### 4.3 创建功能标志

**POST** `/api/config/flags`

**请求体**：
```json
{
  "name": "new_feature",
  "status": "enabled",
  "description": "新功能标志",
  "percentage": null
}
```

**响应**：
```json
{
  "status": "ok",
  "data": {
    "name": "new_feature",
    "enabled": true
  }
}
```

### 4.4 更新功能标志

**PUT** `/api/config/flags/{name}`

**路径参数**：
- `name` (string): 标志名称

**请求体**：
```json
{
  "status": "gradual",
  "description": "Beta 功能",
  "percentage": 50
}
```

**注意**：更新时不需要 `name` 字段，因为路径参数已包含。

**响应**：
```json
{
  "status": "ok",
  "data": {
    "name": "new_feature",
    "enabled": true
  }
}
```

### 4.5 删除功能标志

**DELETE** `/api/config/flags/{name}`

**路径参数**：
- `name` (string): 标志名称

**响应**：
```json
{
  "status": "ok",
  "message": "Feature flag new_feature deleted"
}
```

### 4.6 检查功能标志状态

**GET** `/api/config/flags/{name}/check`

**路径参数**：
- `name` (string): 标志名称

**响应**：**直接返回对象，不包装在 `{ status, data }` 中**

```json
{
  "name": "new_feature",
  "enabled": true
}
```

---

## 5. 提示词管理 (Prompts)

### 5.1 获取提示词列表

**GET** `/api/config/prompts`

**响应**：
```json
{
  "status": "ok",
  "data": {
    "prompts": [
      {
        "name": "default_prompt",
        "template": "You are a helpful assistant. {{input}}",
        "enabled": true
      }
    ]
  }
}
```

**字段说明**：
- `name` (string, required): 提示词名称
- `template` (string, required): 提示词模板（支持 Handlebars 语法，如 `{{variable}}`）
- `enabled` (boolean, required): 是否启用

**注意**：前端使用 `content` 字段，后端应使用 `template` 字段。前端会自动转换。

### 5.2 获取单个提示词

**GET** `/api/config/prompts/{name}`

**路径参数**：
- `name` (string): 提示词名称

**响应**：
```json
{
  "status": "ok",
  "data": {
    "prompt": {
      "name": "default_prompt",
      "template": "You are a helpful assistant. {{input}}",
      "enabled": true
    }
  }
}
```

### 5.3 创建/更新提示词

**PUT** `/api/config/reload/prompt`

**说明**：创建新提示词或更新现有提示词（热重载）

**请求体**：
```json
{
  "name": "default_prompt",
  "template": "You are a helpful assistant. {{input}}",
  "enabled": true
}
```

**响应**：
```json
{
  "status": "ok",
  "message": "Prompt default_prompt reloaded"
}
```

### 5.4 删除提示词

**DELETE** `/api/config/prompts/{name}`

**路径参数**：
- `name` (string): 提示词名称

**响应**：
```json
{
  "status": "ok",
  "message": "Prompt default_prompt deleted"
}
```

---

## 6. 模型调用 (Invoke)

### 6.1 调用模型

**POST** `/api/invoke`

**请求体**：
```json
{
  "input": "你好，请介绍一下自己",
  "adapter": "openai",
  "user_id": "user123"
}
```

**字段说明**：
- `input` (string, required): 输入文本
- `adapter` (string, optional): 指定适配器名称（如果为空，使用路由规则选择）
- `user_id` (string, optional): 用户 ID（用于基于用户的路由策略）

**响应**：
```json
{
  "status": "ok",
  "data": {
    "result": "你好！我是一个 AI 助手...",
    "tasks": ["task1", "task2"],
    "adapter_used": "openai"
  }
}
```

**字段说明**：
- `result` (string, required): 模型返回的结果
- `tasks` (array, optional): 任务列表
- `adapter_used` (string, required): 实际使用的适配器名称

---

## 7. 配置导入导出 (Config Import/Export)

### 7.1 导出配置

**GET** `/api/config/export`

**响应**：
```json
{
  "status": "ok",
  "data": {
    "adapters": [...],
    "routing_rules": [...],
    "flags": [...],
    "prompts": [...]
  }
}
```

### 7.2 导入配置

**POST** `/api/config/import`

**请求体**：
```json
{
  "adapters": [...],
  "routing_rules": [...],
  "flags": [...],
  "prompts": [...]
}
```

**响应**：
```json
{
  "status": "ok",
  "message": "Configuration imported and adapters registered successfully"
}
```

---

## 错误响应格式

当发生错误时，响应格式如下：

```json
{
  "status": "error",
  "message": "错误描述信息"
}
```

**常见 HTTP 状态码**：
- `200`: 成功
- `400`: 请求参数错误
- `404`: 资源不存在
- `500`: 服务器内部错误

---

## 重要说明

1. **字段映射**：
   - 提示词的 `template`（后端）↔ `content`（前端）会自动转换
   - 前端发送提示词时，会将 `content` 转换为 `template`，并添加 `enabled: true`

2. **响应格式**：
   - 大部分接口返回 `{ status: "ok", data: {...} }` 格式
   - 路由规则列表和功能标志列表直接返回数组
   - 功能标志检查接口直接返回 `{ name, enabled }` 对象

3. **数据验证**：
   - 所有必需字段都应该进行验证
   - 路由规则的 `models` 数组不能为空
   - 功能标志的 `percentage` 在 `status` 为 `gradual` 时必需，范围 0-100

4. **热重载**：
   - 适配器和提示词使用 `PUT /api/config/reload/*` 接口进行热重载
   - 创建和更新使用同一个接口

---

## 测试建议

建议使用以下工具测试 API：
- Postman
- curl
- Swagger UI（如果后端提供）

---

**文档版本**：v1.0  
**最后更新**：2024  
**维护者**：前端团队

