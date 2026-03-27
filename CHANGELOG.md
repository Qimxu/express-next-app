# 更新日志

所有项目的显著更改都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
并且本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [Unreleased]

### Added

- 统一端口架构 - Express + Next.js 共用 3000 端口
- 完整的用户认证系统（注册/登录/刷新/登出）
- JWT 双 Token 机制（Access Token + Refresh Token）
- Redis Token 黑名单支持
- 密码重置功能（邮件链接）
- 基于角色的权限控制（RBAC）
- API 限流保护
- Zod 输入数据验证
- 统一错误处理
- Winston 结构化日志（生产环境自动轮转）
- 国际化支持（中英文）
- Git 提交检查（Husky + lint-staged）
- Jest 单元测试
- MySQL 数据库迁移系统

### Changed

- 升级到 Next.js 16 + React 19
- 使用 Turbopack 加速开发构建
- 更新 ESLint 到 9.x（Flat Config 格式）

### Fixed

- 修复 React 类型版本不匹配问题
- 修复 JWT 密钥长度不足问题

## [1.0.0] - 2025-03-27

### Added

- 项目初始版本
- Express.js 后端框架
- Next.js 前端框架
- MySQL 数据库连接
- Redis 缓存支持
- 基础项目结构
