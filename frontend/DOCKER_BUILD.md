# 前端 Docker 构建说明

## 概述

此 Dockerfile 使用多阶段构建，将用户端和管理端两个 Vue 3 SPA 应用构建并部署到单个 Nginx 容器中。

## 构建架构

### 阶段 1: 构建用户端 (build-frontend)
- 基础镜像: `node:18-alpine`
- 工作目录: `/app/frontend`
- 输出: `/app/frontend/dist`

### 阶段 2: 构建管理端 (build-admin)
- 基础镜像: `node:18-alpine`
- 工作目录: `/app/admin`
- 输出: `/app/admin/dist`
- 配置: `base: '/admin/'` (在 vite.config.ts 中设置)

### 阶段 3: Nginx 生产镜像
- 基础镜像: `nginx:alpine`
- 用户端: 部署到 `/usr/share/nginx/html` (根路径 `/`)
- 管理端: 部署到 `/usr/share/nginx/html/admin` (路径 `/admin`)

## 构建命令

从项目根目录执行:

```bash
docker build -f frontend/Dockerfile -t family-gift-ledger-frontend .
```

## 运行容器

```bash
docker run -p 80:80 family-gift-ledger-frontend
```

## 访问地址

- 用户端: http://localhost/
- 管理端: http://localhost/admin/
- API 代理: http://localhost/api/ → http://backend:3000/api/

## Nginx 配置特性

1. **SPA 路由支持**: 使用 `try_files` 确保前端路由正常工作
2. **API 反向代理**: `/api/` 请求转发到后端服务
3. **静态资源缓存**: JS/CSS/图片等资源设置 1 年缓存
4. **管理端独立路径**: `/admin` 路径使用 `alias` 指令正确处理

## 注意事项

- 管理端的 `vite.config.ts` 必须设置 `base: '/admin/'`
- Nginx 配置文件位于 `nginx/default.conf`
- 构建上下文为项目根目录，可访问 `frontend/`、`admin/` 和 `nginx/` 目录
