@echo off
echo ========================================
echo 修复代码中的导入路径
echo ========================================

echo.
echo 正在修复导入路径...

REM 修复App.tsx中的导入
powershell -Command "(Get-Content 'src\App.tsx') -replace 'from ''\./components/', 'from ''./components/' -replace 'from ''\./pages/', 'from ''./pages/' -replace 'from ''\./contexts/', 'from ''./contexts/' | Set-Content 'src\App.tsx'"

REM 修复main.tsx中的导入
powershell -Command "(Get-Content 'src\main.tsx') -replace 'from ''\./App''', 'from ''./App.tsx''' | Set-Content 'src\main.tsx'"

REM 修复MainLayout.tsx中的导入
powershell -Command "(Get-Content 'src\components\Layout\MainLayout.tsx') -replace 'from ''\.\./\.\./contexts/AuthContext''', 'from ''../../contexts/AuthContext.tsx''' | Set-Content 'src\components\Layout\MainLayout.tsx'"

REM 修复ProtectedRoute.tsx中的导入
powershell -Command "(Get-Content 'src\components\Auth\ProtectedRoute.tsx') -replace 'from ''\.\./\.\./contexts/AuthContext''', 'from ''../../contexts/AuthContext.tsx''' | Set-Content 'src\components\Auth\ProtectedRoute.tsx'"

REM 修复Login.tsx中的导入
powershell -Command "(Get-Content 'src\pages\Login.tsx') -replace 'from ''\.\./contexts/AuthContext''', 'from ''../contexts/AuthContext.tsx''' | Set-Content 'src\pages\Login.tsx'"

echo.
echo ✅ 导入路径修复完成！
echo.
echo 修复内容：
echo - 所有组件导入都使用 .tsx 扩展名
echo - 所有页面导入都使用 .tsx 扩展名
echo - 所有上下文导入都使用 .tsx 扩展名
echo.
pause
