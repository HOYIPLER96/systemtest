@echo off
chcp 65001 >nul
echo.
echo ========================================
echo   业乐教育中心催费管理系统 - GitHub上传脚本
echo ========================================
echo.

echo 🔍 检查Git是否已安装...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误：未检测到Git，请先安装Git
    echo 📥 下载地址：https://git-scm.com/downloads
    pause
    exit /b 1
)
echo ✅ Git已安装

echo.
echo 🔍 检查当前目录...
if not exist "package.json" (
    echo ❌ 错误：请在项目根目录运行此脚本
    echo 📁 当前目录：%cd%
    pause
    exit /b 1
)
echo ✅ 当前目录正确

echo.
echo 📝 请输入GitHub仓库信息：
echo.

set /p github_username=请输入您的GitHub用户名: 
set /p github_repo=请输入仓库名称 (默认: yele-education-fee-system): 

if "%github_repo%"=="" set github_repo=yele-education-fee-system

echo.
echo 📋 仓库信息确认：
echo   用户名: %github_username%
echo   仓库名: %github_repo%
echo   仓库地址: https://github.com/%github_username%/%github_repo%.git
echo.

set /p confirm=确认信息正确吗？(y/n): 
if /i "%confirm%" neq "y" (
    echo ❌ 操作已取消
    pause
    exit /b 0
)

echo.
echo 🚀 开始上传到GitHub...

echo.
echo 1️⃣ 初始化Git仓库...
git init

echo.
echo 2️⃣ 添加远程仓库...
git remote add origin https://github.com/%github_username%/%github_repo%.git

echo.
echo 3️⃣ 添加所有文件...
git add .

echo.
echo 4️⃣ 提交更改...
git commit -m "Initial commit: 业乐教育中心催费管理系统 v1.0.0"

echo.
echo 5️⃣ 设置主分支...
git branch -M main

echo.
echo 6️⃣ 推送到GitHub...
git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo 🎉 上传成功！
    echo.
    echo 📱 您现在可以：
    echo   1. 访问 https://github.com/%github_username%/%github_repo%
    echo   2. 查看您的项目代码
    echo   3. 分享给其他人
    echo   4. 继续开发新功能
    echo.
    echo 💡 提示：如果遇到推送失败，请检查：
    echo   - GitHub仓库是否已创建
    echo   - 网络连接是否正常
    echo   - 是否有权限访问该仓库
) else (
    echo ❌ 上传失败，请检查错误信息
    echo.
    echo 🔧 常见解决方案：
    echo   1. 确保GitHub仓库已创建
    echo   2. 检查网络连接
    echo   3. 确认GitHub凭据正确
    echo   4. 尝试使用SSH密钥认证
)

echo.
echo 📚 更多帮助请查看：
echo   - README.md - 项目说明
echo   - GITHUB_DEPLOYMENT.md - 详细部署指南
echo   - QUICK_START.md - 快速启动指南
echo.

pause
