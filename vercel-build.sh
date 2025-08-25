#!/bin/bash

echo "开始Vercel构建..."

# 安装依赖
npm install

# 运行构建
npm run build

# 检查构建结果
if [ -f "dist/index.html" ]; then
    echo "✅ 构建成功！"
    ls -la dist/
else
    echo "❌ 构建失败"
    exit 1
fi
