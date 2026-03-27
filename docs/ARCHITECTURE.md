# 项目架构

## 概述

Express Next App 采用前后端统一端口架构，通过 Express 处理 API 请求，Next.js 处理前端渲染，共享同一服务器端口。

```
┌─────────────────────────────────────────────────────────┐
│                      Client                             │
│                  (Browser/Mobile)                       │
└─────────────────────────┬───────────────────────────────┘
                          │ HTTP
                          ▼
┌─────────────────────────────────────────────────────────┐
│                   Nginx (可选)                          │
│              (SSL/反向代理/静态缓存)                     │
└─────────────────────────┬───────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                 Express Server                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Security (Helmet, CORS, Rate Limit)            │   │
│  ├─────────────────────────────────────────────────┤   │
│  │  Body Parsing (JSON, URL-encoded)               │   │
│  ├─────────────────────────────────────────────────┤   │
│  │  API Routes (/api/*)                            │   │
│  │  ├─ /api/auth/*   → Auth Module                 │   │
│  │  └─ /api/users/*  → Users Module                │   │
│  ├─────────────────────────────────────────────────┤   │
│  │  Next.js Handler (/*)                           │   │
│  │  └─ Page Rendering / Static Files               │   │
│  ├─────────────────────────────────────────────────┤   │
│  │  Error Handler                                  │   │
│  └─────────────────────────────────────────────────┘   │
└────────────┬──────────────────────────────┬─────────────┘
             │                              │
             ▼                              ▼
┌─────────────────────┐          ┌─────────────────────┐
│       MySQL         │          │       Redis         │
│  (Data Storage)     │          │  (Session/Cache)    │
└─────────────────────┘          └─────────────────────┘
```

## 目录结构详解

```
express-next-app/
│
├── app/                          # Next.js App Router
│   ├── [locale]/                 # 国际化路由 (动态段)
│   │   ├── layout.tsx            # 根布局 (Provider, 字体)
│   │   ├── page.tsx              # 首页
│   │   ├── login/                # 登录页面
│   │   ├── register/             # 注册页面
│   │   └── ...                   # 其他页面
│   ├── api/                      # Next.js API Routes
│   │   └── (如有需要)
│   ├── layout.tsx                # 最外层布局
│   └── globals.css               # 全局样式
│
├── src/                          # 后端源代码
│   ├── core/                     # 核心功能模块
│   │   ├── config/               # 配置系统
│   │   │   └── index.ts          # YAML 配置加载器
│   │   ├── router/               # 路由系统
│   │   │   ├── index.ts          # 控制器装饰器 (@Controller, @Get 等)
│   │   │   └── loader.ts         # 自动路由加载
│   │   ├── types/                # 全局类型定义
│   │   │   └── index.ts          # 通用类型 (ApiResponse, JwtPayload 等)
│   │   └── utils/                # 工具函数
│   │       ├── database.ts       # MySQL 连接池
│   │       ├── logger.ts         # Winston 日志
│   │       └── redis.ts          # Redis 客户端
│   │
│   ├── middlewares/              # Express 中间件
│   │   ├── auth.middleware.ts    # JWT 认证
│   │   ├── error.middleware.ts   # 全局错误处理
│   │   ├── rate-limit.middleware.ts  # 限流
│   │   ├── security.middleware.ts    # 安全头
│   │   └── validation.middleware.ts  # 请求验证
│   │
│   └── modules/                  # 业务模块
│       ├── auth/                 # 认证模块
│       │   ├── auth.controller.ts    # 路由处理器
│       │   ├── auth.service.ts       # 业务逻辑
│       │   └── auth.types.ts         # 类型定义
│       └── users/                # 用户模块
│           ├── users.controller.ts
│           ├── users.service.ts
│           └── dto/              # 数据传输对象
│               └── users.dto.ts
│
├── config/                       # YAML 配置文件
│   ├── app.config.development.yaml
│   ├── app.config.production.yaml
│   └── app.config.test.yaml
│
├── messages/                     # i18n 翻译文件
│   ├── en.json
│   └── zh.json
│
├── migrations/                   # 数据库迁移
│   └── *.ts
│
├── seeds/                        # 数据库种子
│   └── *.ts
│
├── test/                         # 测试文件
│   └── test-utils.ts
│
├── docs/                         # 文档
│   ├── API.md                    # API 文档
│   └── DEPLOYMENT.md             # 部署指南
│
└── [config files]                # 各种配置文件
```

## 请求处理流程

```
Incoming Request
       │
       ▼
┌──────────────┐
│   Helmet     │ ─── 安全响应头
└──────────────┘
       │
       ▼
┌──────────────┐
│    CORS      │ ─── 跨域处理
└──────────────┘
       │
       ▼
┌──────────────┐
│ Body Parser  │ ─── 解析 JSON/URL-encoded
└──────────────┘
       │
       ▼
┌──────────────┐    YES    ┌──────────────┐
│ Path: /api/* │──────────▶│ Rate Limiter │
└──────────────┘           └──────────────┘
       │ NO                        │
       ▼                           ▼
┌──────────────┐           ┌──────────────┐
│ Next.js      │           │ Auth Check   │ (如需认证)
│ Handler      │           │ (JWT)        │
└──────────────┘           └──────────────┘
       │                           │
       ▼                           ▼
┌──────────────┐           ┌──────────────┐
│ Page Render  │           │ Controller   │
│ / Static     │           │ Handler      │
└──────────────┘           └──────────────┘
                                   │
                                   ▼
                           ┌──────────────┐
                           │   Service    │ ─── 业务逻辑
                           └──────────────┘
                                   │
                                   ▼
                           ┌──────────────┐
                           │  Database    │ ─── MySQL/Redis
                           └──────────────┘
```

## 模块设计

### 控制器层 (Controller)

负责处理 HTTP 请求和响应：

```typescript
@Controller("/api/auth")
export class AuthController {
  @Post("/login")
  async login(req: Request, res: Response) {
    // 1. 验证输入
    // 2. 调用 Service
    // 3. 返回响应
  }
}
```

**职责**：

- 接收请求参数
- 调用 Service 处理业务
- 返回 HTTP 响应

### 服务层 (Service)

负责业务逻辑：

```typescript
export class AuthService {
  async login(email: string, password: string) {
    // 1. 查询用户
    // 2. 验证密码
    // 3. 生成 Token
    // 4. 返回结果
  }
}
```

**职责**：

- 业务逻辑处理
- 数据验证
- 调用数据库

### 数据访问层

使用原生 SQL + MySQL2：

```typescript
// 使用连接池直接查询
const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
```

**优势**：

- 无 ORM 性能损耗
- SQL 完全可控
- 透明高效

## 认证流程

```
┌─────────┐     1. Login      ┌─────────┐
│ Client  │──────────────────▶│ Server  │
└─────────┘                   └────┬────┘
                                   │
                                   ▼
                          ┌─────────────────┐
                          │ Verify Password │
                          └────────┬────────┘
                                   │
                                   ▼
                          ┌─────────────────┐
                          │ Generate Tokens │
                          │ (Access+Refresh)│
                          └────────┬────────┘
                                   │
                                   ▼
┌─────────┐     2. Tokens     ┌─────────┐
│ Client  │◀──────────────────│ Server  │
└────┬────┘                   └─────────┘
     │
     │ Store Tokens
     ▼
┌───────────────────────────────────────┐
│  3. API Request with Access Token     │
└───────────────────────────────────────┘
     │
     ▼
┌─────────┐                   ┌─────────┐
│ Client  │──────────────────▶│ Server  │
└─────────┘  Authorization:   └────┬────┘
             Bearer <token>        │
                                   ▼
                          ┌─────────────────┐
                          │ Verify JWT      │
                          └────────┬────────┘
                                   │
                                   ▼
                          ┌─────────────────┐
                          │ Check Redis     │
                          │ (Blacklist)     │
                          └────────┬────────┘
                                   │
                                   ▼
                          ┌─────────────────┐
                          │ Process Request │
                          └─────────────────┘

Token Refresh:
┌─────────┐    4. Refresh     ┌─────────┐
│ Client  │──────────────────▶│ Server  │
│         │   refreshToken    │         │
└────┬────┘                   └────┬────┘
     │                            │
     │  5. New Access Token       │
     │◀───────────────────────────│
     │                            │
```

## 数据库设计

```sql
-- 用户表
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- 密码重置令牌表
CREATE TABLE password_resets (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL,
  token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_token (token)
);
```

## 扩展指南

### 添加新模块

1. 创建模块目录

```bash
mkdir src/modules/feature
```

2. 创建控制器

```typescript
@Controller("/api/feature")
export class FeatureController {
  @Get("/")
  async getAll(req: Request, res: Response) {
    // Implementation
  }
}
```

3. 创建服务

```typescript
export class FeatureService {
  async getAll() {
    const [rows] = await db.query("SELECT * FROM features");
    return rows;
  }
}
```

4. 路由自动加载

无需手动注册，路由加载器会自动发现并注册模块。

## 性能优化

1. **数据库连接池**
   - 复用数据库连接
   - 配置合适的池大小

2. **Redis 缓存**
   - Token 黑名单查询
   - 会话存储
   - 热点数据缓存

3. **Next.js 优化**
   - 静态页面生成 (SSG)
   - 服务端渲染 (SSR)
   - 图片优化

4. **API 优化**
   - 请求限流
   - 响应压缩
   - 连接复用
