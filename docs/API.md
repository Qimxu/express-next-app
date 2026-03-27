# API 文档

## 基础信息

- **基础 URL**: `http://localhost:3000/api`
- **内容类型**: `application/json`
- **认证方式**: JWT Bearer Token

## 认证

大部分 API 需要在请求头中携带 JWT Token：

```
Authorization: Bearer <access_token>
```

## 通用响应格式

### 成功响应

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

### 错误响应

```json
{
  "code": 400,
  "message": "错误信息",
  "errors": [{ "field": "email", "message": "邮箱格式不正确" }]
}
```

## 端点列表

### 认证模块

#### 用户注册

```http
POST /api/auth/register
```

**请求体：**

```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "用户名"
}
```

**响应：**

```json
{
  "code": 201,
  "message": "注册成功",
  "data": {
    "id": 1,
    "email": "user@example.com",
    "name": "用户名",
    "createdAt": "2025-03-27T10:00:00Z"
  }
}
```

#### 用户登录

```http
POST /api/auth/login
```

**请求体：**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**响应：**

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 900,
    "user": {
      "id": 1,
      "email": "user@example.com",
      "name": "用户名"
    }
  }
}
```

#### 刷新令牌

```http
POST /api/auth/refresh
```

**请求体：**

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**响应：**

```json
{
  "code": 200,
  "message": "刷新成功",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 900
  }
}
```

#### 用户登出

```http
POST /api/auth/logout
```

**请求头：**

```
Authorization: Bearer <access_token>
```

**响应：**

```json
{
  "code": 200,
  "message": "登出成功"
}
```

#### 忘记密码

```http
POST /api/auth/forgot-password
```

**请求体：**

```json
{
  "email": "user@example.com"
}
```

**响应：**

```json
{
  "code": 200,
  "message": "重置邮件已发送"
}
```

#### 重置密码

```http
POST /api/auth/reset-password
```

**请求体：**

```json
{
  "token": "reset-token-from-email",
  "password": "newpassword123"
}
```

**响应：**

```json
{
  "code": 200,
  "message": "密码重置成功"
}
```

### 用户模块

#### 获取当前用户

```http
GET /api/users/profile
```

**请求头：**

```
Authorization: Bearer <access_token>
```

**响应：**

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "email": "user@example.com",
    "name": "用户名",
    "role": "user",
    "createdAt": "2025-03-27T10:00:00Z",
    "updatedAt": "2025-03-27T10:00:00Z"
  }
}
```

#### 获取用户列表

```http
GET /api/users?page=1&limit=10
```

**请求头：**

```
Authorization: Bearer <access_token>
```

**查询参数：**

| 参数  | 类型   | 必填 | 说明              |
| ----- | ------ | ---- | ----------------- |
| page  | number | 否   | 页码，默认 1      |
| limit | number | 否   | 每页数量，默认 10 |

**响应：**

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "items": [
      {
        "id": 1,
        "email": "user@example.com",
        "name": "用户名",
        "role": "user",
        "createdAt": "2025-03-27T10:00:00Z"
      }
    ],
    "meta": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "totalPages": 1
    }
  }
}
```

#### 获取指定用户

```http
GET /api/users/:id
```

**请求头：**

```
Authorization: Bearer <access_token>
```

**响应：**

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "email": "user@example.com",
    "name": "用户名",
    "role": "user",
    "createdAt": "2025-03-27T10:00:00Z"
  }
}
```

#### 创建用户

```http
POST /api/users
```

**请求头：**

```
Authorization: Bearer <access_token>
```

**请求体：**

```json
{
  "email": "newuser@example.com",
  "password": "password123",
  "name": "新用户",
  "role": "user"
}
```

**响应：**

```json
{
  "code": 201,
  "message": "创建成功",
  "data": {
    "id": 2,
    "email": "newuser@example.com",
    "name": "新用户",
    "role": "user",
    "createdAt": "2025-03-27T10:00:00Z"
  }
}
```

#### 更新用户

```http
PATCH /api/users/:id
```

**请求头：**

```
Authorization: Bearer <access_token>
```

**请求体：**

```json
{
  "name": "更新后的名字",
  "role": "admin"
}
```

**响应：**

```json
{
  "code": 200,
  "message": "更新成功",
  "data": {
    "id": 1,
    "email": "user@example.com",
    "name": "更新后的名字",
    "role": "admin",
    "updatedAt": "2025-03-27T11:00:00Z"
  }
}
```

#### 删除用户

```http
DELETE /api/users/:id
```

**请求头：**

```
Authorization: Bearer <access_token>
```

**响应：**

```json
{
  "code": 200,
  "message": "删除成功"
}
```

## 错误码

| 状态码 | 说明                     |
| ------ | ------------------------ |
| 200    | 成功                     |
| 201    | 创建成功                 |
| 400    | 请求参数错误             |
| 401    | 未认证                   |
| 403    | 无权限                   |
| 404    | 资源不存在               |
| 409    | 资源冲突（如邮箱已存在） |
| 422    | 验证错误                 |
| 429    | 请求过于频繁             |
| 500    | 服务器内部错误           |

## 限流规则

- 认证端点：每 IP 10 次/分钟
- 其他端点：每 IP 100 次/15分钟
- 超过限流将返回 429 状态码
