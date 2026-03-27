# 贡献指南

感谢您对 Express Next App 项目的关注！我们欢迎任何形式的贡献。

## 如何贡献

### 报告问题

如果您发现了 bug 或有新功能建议，请通过 [GitHub Issues](https://github.com/Qimxu/express-next-app/issues) 提交。

提交问题时请包含：

- 问题的详细描述
- 复现步骤
- 期望行为与实际行为
- 运行环境（Node 版本、操作系统等）
- 相关代码片段或错误日志

### 提交代码

1. **Fork 项目** - 点击右上角的 Fork 按钮
2. **克隆您的 Fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/express-next-app.git
   cd express-next-app
   ```
3. **创建分支**
   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/bug-description
   ```
4. **安装依赖**
   ```bash
   npm install
   ```
5. **进行修改** - 编写您的代码
6. **确保代码通过检查**
   ```bash
   npm run lint
   npm test
   ```
7. **提交更改** - Husky 会自动运行 lint-staged
   ```bash
   git add .
   git commit -m "feat: 描述您的更改"
   ```
8. **推送到您的 Fork**
   ```bash
   git push origin feature/your-feature-name
   ```
9. **创建 Pull Request** - 在 GitHub 上提交 PR

## 代码规范

### 提交信息格式

我们使用 [Conventional Commits](https://www.conventionalcommits.org/zh-CN/v1.0.0/) 规范：

- `feat:` 新功能
- `fix:` 修复问题
- `docs:` 文档更新
- `style:` 代码格式（不影响功能）
- `refactor:` 重构
- `perf:` 性能优化
- `test:` 测试相关
- `chore:` 构建/工具相关

示例：

```
feat: 添加用户头像上传功能

- 支持 JPG/PNG 格式
- 最大 2MB
- 使用 sharp 进行图片压缩
```

### 代码风格

- 使用 TypeScript 严格模式
- 遵循 ESLint 和 Prettier 配置
- 使用 2 空格缩进
- 使用单引号
- 行尾不加分号

### 文件组织

```
src/
├── core/           # 核心功能（配置、工具、类型）
├── middlewares/    # Express 中间件
└── modules/        # 业务模块
    └── module-name/
        ├── module.controller.ts
        ├── module.service.ts
        └── module.types.ts
```

## 开发流程

### 启动开发环境

```bash
# 安装依赖
npm install

# 配置环境变量
cp .env.example .env

# 启动 MySQL 和 Redis
docker-compose up -d

# 运行数据库迁移
npm run migrate

# 启动开发服务器
npm run dev
```

### 运行测试

```bash
# 运行所有测试
npm test

# 监视模式
npm run test:watch

# 生成覆盖率报告
npm run test:coverage
```

### 数据库迁移

```bash
# 创建新迁移
npx knex migrate:make migration_name

# 执行迁移
npm run migrate
```

## 行为准则

- 尊重所有参与者
- 接受建设性批评
- 关注对社区最有利的事情
- 展现对他人的同理心

## 许可证

通过贡献代码，您同意您的贡献将在 MIT 许可证下发布。
