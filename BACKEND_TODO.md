# 后端待修复问题清单

## 🔴 紧急问题

### 1. 路由规则更新接口 - 422 错误

**问题**：
- 接口：`PUT /api/config/routing/rules/{name}`
- 错误：422 Unprocessable Entity
- 原因：后端期望请求体中包含 `name` 字段，但这是冗余的（路径参数已包含）

**当前后端实现**：
```rust
// 后端期望的请求体
pub struct CreateRuleRequest {
    pub name: String,        // ← 冗余字段
    pub strategy: String,
    pub models: Vec<ModelWeight>,
    pub priority: Option<u32>,
}
```

**建议的后端修改**：
```rust
// 创建一个单独的更新请求类型
pub struct UpdateRuleRequest {
    // pub name: String,     // ← 移除，使用路径参数
    pub strategy: String,
    pub models: Vec<ModelWeight>,
    pub priority: Option<u32>,
}

// 更新 handler
pub async fn update_routing_rule(
    Extension(state): Extension<Arc<AppState>>,
    axum::extract::Path(name): axum::extract::Path<String>,
    Json(payload): Json<UpdateRuleRequest>,  // ← 使用新类型
) -> Json<serde_json::Value> {
    // ...
}
```

**前端临时解决方案**：
- ✅ 已在请求体中临时添加 `name` 字段以兼容当前后端实现
- 文件：`src/api/services/routing.ts:27-30`

**影响**：
- RESTful 设计不规范
- 数据冗余
- 可能导致数据不一致（路径参数与请求体中的 name 不同时）

---

### 2. 功能标志更新接口 - 可能存在同样问题

**接口**：`PUT /api/config/flags/{name}`

**检查项**：
- 后端是否也期望请求体中包含 `name` 字段？
- 建议与路由规则接口统一处理

**前端临时解决方案**：
- ✅ 已在请求体中临时添加 `name` 字段以兼容
- 文件：`src/api/services/flags.ts:24-32`

---

## 📋 建议的后端改进

### 1. 统一更新接口规范

**原则**：当路径参数已包含资源标识符时，请求体不应再包含该字段

**影响的接口**：
- `PUT /api/config/routing/rules/{name}`
- `PUT /api/config/flags/{name}`

### 2. 创建独立的更新请求类型

为每个更新接口创建单独的请求类型（不包含 `name` 字段）：

```rust
// 路由规则
pub struct CreateRuleRequest { name: String, ... }
pub struct UpdateRuleRequest { /* 不包含 name */ ... }

// 功能标志
pub struct CreateFlagRequest { name: String, ... }
pub struct UpdateFlagRequest { /* 不包含 name */ ... }
```

### 3. 文档一致性

确保 OpenAPI 文档中的请求体定义与实际实现一致。

---

## ✅ 前端已完成的兼容处理

前端已临时添加 `name` 字段以兼容当前后端实现，但这不是最佳实践。

当后端修复后，前端可以：
1. 移除临时添加的 `name` 字段
2. 直接发送 `UpdateRoutingRuleRequest` 和 `UpdateFeatureFlagRequest` 类型的数据

---

**优先级**：🔴 高  
**预计修复时间**：30 分钟  
**影响范围**：路由规则和功能标志的更新功能

