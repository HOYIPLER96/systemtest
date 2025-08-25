@echo off
echo 开始Vercel构建...

REM 安装依赖
call npm install

REM 运行构建
call npm run build

REM 检查构建结果
if exist "dist\index.html" (
    echo ✅ 构建成功！
    dir dist
) else (
    echo ❌ 构建失败
    exit /b 1
)
