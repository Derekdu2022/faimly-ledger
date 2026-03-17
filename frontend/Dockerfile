# 多阶段构建 Dockerfile - 用户端 + 管理端

# 阶段 1: 构建用户端
FROM node:18-alpine AS build-frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# 阶段 2: 构建管理端
FROM node:18-alpine AS build-admin
WORKDIR /app/admin
COPY admin/package*.json ./
RUN npm ci
COPY admin/ ./
RUN npm run build

# 阶段 3: Nginx 生产镜像
FROM nginx:alpine
# 复制用户端构建产物到根路径
COPY --from=build-frontend /app/frontend/dist /usr/share/nginx/html
# 复制管理端构建产物到 /admin 路径
COPY --from=build-admin /app/admin/dist /usr/share/nginx/html/admin
# 复制 Nginx 配置
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
