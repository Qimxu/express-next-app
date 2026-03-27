# 部署指南

## 目录

- [Docker 部署](#docker-部署)
- [手动部署](#手动部署)
- [Vercel 部署](#vercel-部署)
- [生产环境检查清单](#生产环境检查清单)

## Docker 部署

### 快速启动（推荐）

1. **克隆项目**

```bash
git clone https://github.com/Qimxu/express-next-app.git
cd express-next-app
```

2. **配置环境变量**

```bash
cp .env.example .env
# 编辑 .env 文件，设置强密码和密钥
```

3. **启动所有服务**

```bash
docker-compose up -d
```

这将启动：

- 应用服务 (端口 3000)
- MySQL 数据库 (端口 3306)
- Redis 缓存 (端口 6379)

4. **运行数据库迁移**

```bash
docker-compose exec app npm run migrate
```

5. **查看日志**

```bash
docker-compose logs -f app
```

### 仅启动数据库（开发环境）

```bash
docker-compose -f docker-compose.dev.yml up -d
```

然后在本地运行应用：

```bash
npm install
npm run dev
```

### Docker 生产部署

1. **构建镜像**

```bash
docker build -t express-next-app:latest .
```

2. **运行容器**

```bash
docker run -d \
  --name express-next-app \
  -p 3000:3000 \
  --env-file .env \
  -v $(pwd)/logs:/app/logs \
  express-next-app:latest
```

## 手动部署

### 环境要求

- Node.js 18+
- MySQL 8.0+
- Redis 7+

### 部署步骤

1. **安装依赖**

```bash
npm ci --production
```

2. **构建应用**

```bash
npm run build
```

3. **配置环境变量**

```bash
export NODE_ENV=production
export PORT=3000
export DB_HOST=localhost
export DB_PORT=3306
export DB_USERNAME=your_db_user
export DB_PASSWORD=your_strong_password
export DB_DATABASE=express_next_app
export REDIS_HOST=localhost
export REDIS_PORT=6379
export JWT_SECRET=your-super-secret-jwt-key-min-32-chars
export JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
```

4. **运行迁移**

```bash
npm run migrate
```

5. **启动应用**

```bash
npm start
```

### 使用 PM2 进程管理

```bash
npm install -g pm2

pm2 start dist/main.js --name express-next-app

# 设置开机自启
pm2 startup
pm2 save
```

### 使用 Systemd

创建 `/etc/systemd/system/express-next-app.service`：

```ini
[Unit]
Description=Express Next App
After=network.target

[Service]
Type=simple
User=nodejs
WorkingDirectory=/var/www/express-next-app
ExecStart=/usr/bin/node dist/main.js
Restart=on-failure
Environment=NODE_ENV=production
Environment=PORT=3000
# ... 其他环境变量

[Install]
WantedBy=multi-user.target
```

启用服务：

```bash
sudo systemctl enable express-next-app
sudo systemctl start express-next-app
sudo systemctl status express-next-app
```

## Vercel 部署

由于本项目使用统一端口架构，需要分别部署前后端。

### 前端部署

1. 修改 `next.config.ts`：

```typescript
const nextConfig = {
  output: "standalone",
  // API 请求指向后端服务
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://your-api-domain.com/api/:path*",
      },
    ];
  },
};
```

2. 推送到 GitHub 并导入 Vercel

3. 配置环境变量

### 后端部署

后端可以部署到：

- Railway
- Render
- Fly.io
- AWS/GCP/Azure

示例（Railway）：

1. 创建 `railway.json`：

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm run migrate && npm start",
    "healthcheckPath": "/health",
    "healthcheckTimeout": 100,
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

## 生产环境检查清单

### 安全

- [ ] 更改所有默认密码
- [ ] 使用强 JWT 密钥（至少 32 字符）
- [ ] 配置正确的 CORS 源
- [ ] 启用 HTTPS
- [ ] 配置安全响应头（Helmet 已内置）
- [ ] 设置合理的限流规则
- [ ] 禁用根账号远程登录 MySQL
- [ ] 使用非 root 用户运行应用

### 数据库

- [ ] 定期备份数据库
- [ ] 配置连接池大小
- [ ] 启用查询日志（可选）
- [ ] 优化慢查询

### 性能

- [ ] 启用 Redis 持久化
- [ ] 配置日志轮转
- [ ] 使用 CDN 加速静态资源
- [ ] 启用 Gzip/Brotli 压缩
- [ ] 配置适当的 Node.js 内存限制

### 监控

- [ ] 配置日志收集（ELK/Loki）
- [ ] 设置应用监控（Prometheus/Grafana）
- [ ] 配置错误告警（Sentry）
- [ ] 设置健康检查端点监控

### 其他

- [ ] 配置域名和 DNS
- [ ] 设置反向代理（Nginx/Caddy）
- [ ] 配置 SSL 证书（Let's Encrypt）
- [ ] 设置时区
- [ ] 配置邮件服务（密码重置需要）

## Nginx 反向代理配置

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 强制 HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # 安全头
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # 静态文件缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # 反向代理到应用
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # 超时设置
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
}
```

## 故障排查

### 应用无法启动

```bash
# 检查日志
pm2 logs

# 检查端口占用
lsof -i :3000

# 检查环境变量
node -e "console.log(process.env)"
```

### 数据库连接失败

```bash
# 检查 MySQL 状态
systemctl status mysql

# 检查连接
mysql -u root -p -e "SHOW DATABASES;"

# 检查 Redis
redis-cli ping
```

### 内存不足

```bash
# 增加 Node.js 内存限制
node --max-old-space-size=4096 dist/main.js

# 或 PM2 配置
pm2 start dist/main.js --name express-next-app --node-args="--max-old-space-size=4096"
```
