# Express Next App

基于 **Express.js + Next.js 16** 的全栈应用模板，采用 Express 绿色 + Next 蓝色主题设计。

## 技术栈

### 后端

- **Express.js** - 极简、灵活的 Node.js Web 应用框架
- **MySQL2 + Knex** - 原生 SQL 查询构建器
- **Redis** - 缓存与会话存储
- **JWT** - 无状态认证 (jose)
- **Zod** - 运行时数据验证
- **Winston** - 日志记录

### 前端

- **Next.js 16** - React 全栈框架
- **React 18** - UI 库
- **TypeScript** - 类型安全
- **Tailwind CSS** - 原子化 CSS
- **next-intl** - 国际化

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env 文件配置数据库等信息
```

### 3. 创建数据库

```bash
# 创建数据库
mysql -u root -p -e "CREATE DATABASE express_next_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 运行迁移
npm run migrate
```

### 4. 启动开发服务器

```bash
npm run dev
```

- 前端: http://localhost:3000
- 后端 API: http://localhost:3001

### 5. 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
express-next-app/
├── src/                      # 后端源码
│   ├── core/                 # 核心功能
│   ├── middlewares/          # Express 中间件
│   └── modules/              # 业务模块
├── app/                      # Next.js 前端
│   └── [locale]/             # 国际化路由
├── config/                   # YAML 配置文件
├── migrations/               # 数据库迁移
├── messages/                 # i18n 翻译文件
└── test/                     # 测试文件
```

## API 文档

### 认证模块

| 方法 | 路径                        | 描述       |
| ---- | --------------------------- | ---------- |
| POST | `/api/auth/login`           | 用户登录   |
| POST | `/api/auth/register`        | 用户注册   |
| POST | `/api/auth/refresh`         | 刷新 Token |
| POST | `/api/auth/logout`          | 用户登出   |
| POST | `/api/auth/forgot-password` | 忘记密码   |
| POST | `/api/auth/reset-password`  | 重置密码   |

### 用户模块

| 方法   | 路径                 | 描述         |
| ------ | -------------------- | ------------ |
| GET    | `/api/users/profile` | 获取当前用户 |
| GET    | `/api/users`         | 获取用户列表 |
| GET    | `/api/users/:id`     | 获取指定用户 |
| POST   | `/api/users`         | 创建用户     |
| PATCH  | `/api/users/:id`     | 更新用户     |
| DELETE | `/api/users/:id`     | 删除用户     |

## 特性

- ✅ 完整的用户认证系统（注册/登录/刷新/登出）
- ✅ 密码重置功能
- ✅ 基于角色的权限控制（RBAC）
- ✅ JWT + Redis Token 黑名单
- ✅ 请求限流保护
- ✅ 输入数据验证（Zod）
- ✅ 统一错误处理
- ✅ 结构化日志（Winston）
- ✅ 国际化支持（i18n）
- ✅ 响应式设计
- ✅ 现代化 UI（Express 绿 + Next 蓝）

## 设计规范

本项目遵循 **Claude Code** 设计规范：

- **字体**: DM Sans, Sora（避免使用 Inter）
- **颜色**: Express 绿色系 + Next 蓝色系
- **间距**: 8px 基础间距系统
- **动效**: cubic-bezier(0.16, 1, 0.3, 1) 缓动
- **无障碍**: 完整的 focus 状态、语义化 HTML

## 许可证

MIT
