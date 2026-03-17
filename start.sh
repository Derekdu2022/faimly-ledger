#!/bin/bash

# 家庭人情往来记账系统 - 快速启动脚本

set -e

echo "=========================================="
echo "家庭人情往来记账系统 - Docker Compose 部署"
echo "=========================================="
echo ""

# 检查 Docker 是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ 错误: Docker 未安装"
    echo "请先安装 Docker: https://docs.docker.com/get-docker/"
    exit 1
fi

# 检查 Docker Compose 是否安装
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ 错误: Docker Compose 未安装"
    echo "请先安装 Docker Compose: https://docs.docker.com/compose/install/"
    exit 1
fi

# 检查 .env 文件是否存在
if [ ! -f .env ]; then
    echo "⚠️  未找到 .env 文件，正在从 .env.example 创建..."
    cp .env.example .env
    echo "✅ 已创建 .env 文件"
    echo ""
    echo "⚠️  重要提示："
    echo "   请编辑 .env 文件，修改以下敏感参数："
    echo "   - DB_PASSWORD: 数据库密码"
    echo "   - JWT_SECRET: JWT 访问令牌密钥（至少 32 字符）"
    echo "   - JWT_REFRESH_SECRET: JWT 刷新令牌密钥（至少 32 字符）"
    echo ""
    read -p "是否现在编辑 .env 文件？(y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        ${EDITOR:-nano} .env
    else
        echo "⚠️  请稍后手动编辑 .env 文件后再启动服务"
        exit 0
    fi
fi

echo ""
echo "🚀 正在启动服务..."
echo ""

# 启动服务
docker-compose up -d

echo ""
echo "✅ 服务启动成功！"
echo ""
echo "📊 服务状态："
docker-compose ps
echo ""
echo "🌐 访问地址："
echo "   用户端: http://localhost"
echo "   管理端: http://localhost/admin"
echo "   API:    http://localhost/api"
echo ""
echo "� 默认管理员账号："
echo "   用户名: admin"
echo "   密码:   admin"
echo "   ⚠️  首次登录后请立即修改密码！"
echo ""
echo "�📝 查看日志："
echo "   docker-compose logs -f"
echo ""
echo "🛑 停止服务："
echo "   docker-compose down"
echo ""
