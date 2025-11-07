# Nexus Web - 多模型 LLM 统一网关前端

这是 Nexus 后端的前端管理界面，提供完整的适配器管理、路由规则配置、功能标志管理等功能。

## 技术栈

- **React 18** + **TypeScript** - 前端框架
- **Vite** - 构建工具
- **Ant Design 5** - UI 组件库
- **Zustand** - 状态管理
- **Axios** - HTTP 客户端
- **React Router** - 路由管理
- **Recharts** - 图表库（已安装，可在仪表盘中使用）

## 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

创建 `.env` 文件（或复制 `.env.example`）：

```bash
VITE_API_BASE_URL=http://localhost:3000
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 功能特性

### 1. 仪表盘
- 系统健康状态监控
- 适配器、路由规则、功能标志统计
- 快速查看适配器和提示词列表

### 2. 聊天界面
- 与 LLM 模型交互
- 支持选择特定适配器
- 支持用户 ID 设置
- 实时消息显示

### 3. 适配器管理
- 添加/编辑/删除适配器
- 启用/禁用适配器
- 查看计费统计
- 支持配置 API Key、模型、Base URL

### 4. 路由规则管理
- 创建/编辑路由规则
- 支持多种路由策略：
  - 轮询 (Round Robin)
  - 随机 (Random)
  - 加权 (Weighted)
  - 最少连接 (Least Connections)
  - 基于用户 (User Based)
  - 哈希 (Hash Based)
- 配置模型权重和优先级

### 5. 功能标志管理
- 创建/编辑功能标志
- 支持三种状态：启用、禁用、渐进式发布
- 渐进式发布支持百分比配置

### 6. 提示词管理
- 创建/编辑提示词模板
- 支持 Handlebars 语法（`{{variable}}`）
- 模板预览功能

### 7. 配置管理
- 导出所有配置到 JSON 文件
- 从 JSON 文件导入配置
- 一键备份/恢复

## 项目结构

采用分层架构设计，详见 `ARCHITECTURE.md`：

```
src/
├── api/              # API 接口层（按模块拆分）
├── services/         # 业务逻辑层
├── store/            # 状态管理层（Zustand）
├── types/            # TypeScript 类型定义（按模块拆分）
├── constants/        # 常量定义（按模块分类）
├── utils/            # 工具函数
├── components/       # 公共组件
├── pages/            # 页面组件
└── hooks/            # React Hooks
```

## 开发文档

- **📖 ARCHITECTURE.md** - 详细架构设计文档
- **📘 DEV_GUIDE.md** - 完整开发指南（供 AI 使用）

## 开发说明

详细的开发指南请查看 `DEV_GUIDE.md`，包含：
- 如何添加新功能模块
- 代码规范和最佳实践
- 常用代码模式
- 常见问题解决方案

### 快速添加新功能

1. 在 `src/types/` 中定义类型
2. 在 `src/api/services/` 中添加 API 方法
3. 在 `src/services/` 中添加业务逻辑（可选）
4. 在 `src/store/` 中添加状态管理（可选）
5. 创建页面组件在 `src/pages/`
6. 在 `src/App.tsx` 中添加路由

## 注意事项

1. 确保后端服务运行在 `http://localhost:3000`（或配置的环境变量地址）
2. 后端 API 文档地址：http://localhost:3000/docs
3. 所有操作都需要后端服务正常运行

## 许可证

MIT
