# 家庭人情往来记账系统

一个面向家庭用户的数字化记账工具，用于记录和管理宴席份子钱、新年红包、压岁钱等各类人情收支。

## 功能特性

- 📝 **人情记账**：记录收支、往来对象、金额、分类、事件等详细信息
- 👥 **联系人管理**：维护往来对象档案，支持模糊搜索
- 📊 **统计分析**：总览统计、分类汇总、联系人汇总、月度趋势
- 📤 **导入导出**：支持 CSV 批量导入导出
- 🔐 **权限控制**：基于角色的访问控制（ADMIN/MEMBER）
- 📱 **移动适配**：响应式设计，支持移动端和桌面端
- 🐳 **容器化部署**：Docker Compose 一键部署

## 技术栈

- **前端**: Vue 3 + Vite + TypeScript
  - 用户端: Vant 4 (移动端优先)
  - 管理端: Naive UI (桌面端管理后台)
- **后端**: NestJS + TypeORM + MySQL 8.0
- **认证**: JWT (access + refresh token)
- **部署**: Docker Compose + Nginx

## 快速开始

### 前置要求

- Docker Engine 20.10+
- Docker Compose 2.0+

### 一键启动

```bash
# 克隆项目（如果需要）
# git clone <repository-url>
# cd family-gift-ledger

# 使用启动脚本
chmod +x start.sh
./start.sh
```

或手动启动：

```bash
# 1. 复制环境变量配置
cp .env.example .env

# 2. 编辑 .env 文件，修改敏感参数
nano .env

# 3. 启动所有服务
docker-compose up -d

# 4. 查看服务状态
docker-compose ps

# 5. 查看日志
docker-compose logs -f
```

### 访问应用

- **用户端**: http://localhost
- **管理端**: http://localhost/admin
- **API**: http://localhost/api

### 默认管理员账号

首次部署后，系统会自动创建默认管理员账号：

- **用户名**: `admin`
- **密码**: `admin`

⚠️ **重要**：首次登录后请立即修改默认密码！

## 项目结构

```
family-gift-ledger/
├── backend/              # NestJS 后端 API
│   ├── src/
│   │   ├── auth/        # 认证授权模块
│   │   ├── users/       # 用户管理模块
│   │   ├── contacts/    # 联系人模块
│   │   ├── categories/  # 分类模块
│   │   ├── events/      # 事件模块
│   │   ├── ledger/      # 记账记录模块
│   │   ├── statistics/  # 统计分析模块
│   │   └── admin/       # 后台管理模块
│   └── migrations/      # 数据库迁移
├── frontend/            # Vue 3 用户端
│   └── src/
│       ├── views/       # 页面组件
│       ├── api/         # API 请求
│       └── stores/      # 状态管理
├── admin/               # Vue 3 管理端
│   └── src/
│       ├── views/       # 管理页面
│       └── api/         # API 请求
├── nginx/               # Nginx 配置
├── docker-compose.yml   # Docker Compose 配置
└── DEPLOYMENT.md        # 详细部署文档
```

## 常用命令

```bash
# 启动服务
docker-compose up -d

# 停止服务
docker-compose down

# 停止并删除所有数据（包括数据库）
docker-compose down -v

# 重新构建并启动
docker-compose up -d --build

# 查看日志
docker-compose logs -f

# 查看特定服务日志
docker-compose logs -f api
docker-compose logs -f mysql
docker-compose logs -f nginx

# 重启特定服务
docker-compose restart api

# 进入容器
docker-compose exec api sh
docker-compose exec mysql mysql -u ledger_user -p
```

## 数据备份

```bash
# 备份数据库
docker-compose exec mysql mysqldump -u root -p${DB_PASSWORD} ${DB_DATABASE} > backup.sql

# 恢复数据库
docker-compose exec -T mysql mysql -u root -p${DB_PASSWORD} ${DB_DATABASE} < backup.sql
```

## 开发指南

### 后端开发

```bash
cd backend
npm install
npm run start:dev  # 开发模式
npm run test       # 运行测试
npm run build      # 构建
```

### 前端开发（用户端）

```bash
cd frontend
npm install
npm run dev        # 开发模式
npm run build      # 构建
```

### 前端开发（管理端）

```bash
cd admin
npm install
npm run dev        # 开发模式
npm run build      # 构建
```

## 安全建议

- ⚠️ 生产环境必须修改所有默认密码和密钥
- ⚠️ JWT_SECRET 和 JWT_REFRESH_SECRET 应使用强随机字符串（至少 32 字符）
- ⚠️ 建议配置 HTTPS（可使用 Let's Encrypt + Certbot）
- ⚠️ 定期备份数据库数据
- ⚠️ 不要将 .env 文件提交到版本控制系统

## 故障排查

详细的故障排查指南请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 许可证

UNLICENSED
