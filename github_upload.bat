@echo off
echo ========================================
echo 业乐教育中心催费管理系统 - GitHub上传
echo ========================================

echo.
echo 请输入您的GitHub用户名:
set /p github_username=

echo 请输入您的仓库名称:
set /p repo_name=

echo.
echo 正在初始化Git仓库...

REM 初始化Git仓库
git init

REM 添加远程仓库
git remote add origin https://github.com/%github_username%/%repo_name%.git

REM 添加所有文件
git add .

REM 提交更改
git commit -m "Initial commit: 业乐教育中心催费管理系统"

REM 设置主分支
git branch -M main

REM 推送到GitHub
echo.
echo 正在推送到GitHub...
git push -u origin main

echo.
echo ========================================
echo 上传完成！
echo ========================================
echo 您的系统已上传到: https://github.com/%github_username%/%repo_name%
echo.
echo 下一步:
echo 1. 进入仓库设置
echo 2. 启用GitHub Pages
echo 3. 选择"GitHub Actions"作为Source
echo.
pause
