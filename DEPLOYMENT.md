# 部署指南

## 使用 Docker Compose 部署

### 前置要求

- Docker Engine 20.10+
- Docker Compose 2.0+

### 快速开始

1. **复制环境变量配置文件**

```bash
cp .env.example .env
```

2. **编辑 .env 文件，修改敏感参数**

```bash
# 必须修改以下参数：
# - DB_PASSWORD: 数据库密码
# - JWT_SECRET: JWT 访问令牌密钥（至少 32 字符）
# - JWT_REFRESH_SECRET: JWT 刷新令牌密钥（至少 32 字符）

nano .env  # 或使用其他编辑器
```

3. **启动所有服务**

```bash
docker-compose up -d
```

或使用提供的启动脚本：

```bash
chmod +x start.sh
./start.sh
```

4. **查看服务状态**

```bash
docker-compose ps
```

5. **查看日志**

```bash
# 查看所有服务日志
docker-compose logs -f

# 查看特定服务日志
docker-compose logs -f api
docker-compose logs -f mysql
docker-compose logs -f nginx
```

### 访问应用

- **用户端**: http://localhost
- **管理端**: http://localhost/admin
- **API 文档**: http://localhost/api

### 默认管理员账号

首次部署后，系统会自动创建默认管理员账号：

- **用户名**: `admin`
- **密码**: `admin`

⚠️ **重要安全提示**：
- 首次登录后请立即修改默认密码
- 生产环境部署前必须修改默认密码
- 建议使用强密码（至少 8 位，包含大小写字母、数字和特殊字符）

### 服务说明

#### MySQL (mysql:3306)
- 数据库服务，使用 MySQL 8.0
- 数据持久化到 Docker volume `mysql_data`
- 健康检查确保数据库就绪后才启动后端服务

#### API (api:3000)
- NestJS 后端服务
- 依赖 MySQL 服务（等待健康检查通过）
- 自动执行数据库迁移（通过 TypeORM migrationsRun: true）

#### Nginx (nginx:80)
- 前端静态文件服务器
- 反向代理 API 请求到后端服务
- 同时托管用户端（/）和管理端（/admin）

### 常用命令

```bash
# 停止所有服务
docker-compose down

# 停止并删除所有数据（包括数据库）
docker-compose down -v

# 重新构建并启动
docker-compose up -d --build

# 重启特定服务
docker-compose restart api

# 进入容器 shell
docker-compose exec api sh
docker-compose exec mysql mysql -u root -p
```

### 数据备份

```bash
# 备份数据库
docker-compose exec mysql mysqldump -u root -p${DB_PASSWORD} ${DB_DATABASE} > backup.sql

# 恢复数据库
docker-compose exec -T mysql mysql -u root -p${DB_PASSWORD} ${DB_DATABASE} < backup.sql
```

### 故障排查

#### 后端无法连接数据库
- 检查 MySQL 容器是否健康：`docker-compose ps`
- 查看 MySQL 日志：`docker-compose logs mysql`
- 确认 .env 中的数据库配置正确

#### 前端无法访问 API
- 检查 nginx 配置：`docker-compose exec nginx cat /etc/nginx/conf.d/default.conf`
- 查看 nginx 日志：`docker-compose logs nginx`
- 确认 API 服务正在运行：`docker-compose ps api`

#### 数据库迁移失败
- 查看 API 日志：`docker-compose logs api`
- 手动进入容器检查：`docker-compose exec api sh`

### Amazon Lightsail 部署

1. 创建 Lightsail 实例（推荐配置：2 核 1GB 内存）
2. 安装 Docker 和 Docker Compose
3. 上传项目文件到实例
4. 按照上述步骤配置 .env 并启动服务
5. 配置 Lightsail 防火墙规则，开放 80 端口（HTTP）

### 安全建议

- ⚠️ 生产环境必须修改所有默认密码和密钥
- ⚠️ JWT_SECRET 和 JWT_REFRESH_SECRET 应使用强随机字符串（至少 32 字符）
- ⚠️ 建议配置 HTTPS（可使用 Let's Encrypt + Certbot）
- ⚠️ 定期备份数据库数据
- ⚠️ 不要将 .env 文件提交到版本控制系统
