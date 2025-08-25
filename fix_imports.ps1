# 修复代码中的导入路径
Write-Host "========================================" -ForegroundColor Green
Write-Host "修复代码中的导入路径" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

Write-Host "`n正在修复导入路径..." -ForegroundColor Yellow

# 修复App.tsx中的导入
$appContent = Get-Content 'src\App.tsx' -Raw
$appContent = $appContent -replace "from '\./components/", "from './components/"
$appContent = $appContent -replace "from '\./pages/", "from './pages/"
$appContent = $appContent -replace "from '\./contexts/", "from './contexts/"
$appContent = $appContent -replace "from '\./components/([^']+)'", "from './components/`$1.tsx'"
$appContent = $appContent -replace "from '\./pages/([^']+)'", "from './pages/`$1.tsx'"
$appContent = $appContent -replace "from '\./contexts/([^']+)'", "from './contexts/`$1.tsx'"
Set-Content 'src\App.tsx' $appContent

# 修复main.tsx中的导入
$mainContent = Get-Content 'src\main.tsx' -Raw
$mainContent = $mainContent -replace "from '\./App'", "from './App.tsx'"
Set-Content 'src\main.tsx' $mainContent

# 修复MainLayout.tsx中的导入
$layoutContent = Get-Content 'src\components\Layout\MainLayout.tsx' -Raw
$layoutContent = $layoutContent -replace "from '\.\./\.\./contexts/AuthContext'", "from '../../contexts/AuthContext.tsx'"
Set-Content 'src\components\Layout\MainLayout.tsx' $layoutContent

# 修复ProtectedRoute.tsx中的导入
$routeContent = Get-Content 'src\components\Auth\ProtectedRoute.tsx' -Raw
$routeContent = $routeContent -replace "from '\.\./\.\./contexts/AuthContext'", "from '../../contexts/AuthContext.tsx'"
Set-Content 'src\components\Auth\ProtectedRoute.tsx' $routeContent

# 修复Login.tsx中的导入
$loginContent = Get-Content 'src\pages\Login.tsx' -Raw
$loginContent = $loginContent -replace "from '\.\./contexts/AuthContext'", "from '../contexts/AuthContext.tsx'"
Set-Content 'src\pages\Login.tsx' $loginContent

Write-Host "`n✅ 导入路径修复完成！" -ForegroundColor Green
Write-Host "`n修复内容：" -ForegroundColor Cyan
Write-Host "- 所有组件导入都使用 .tsx 扩展名" -ForegroundColor White
Write-Host "- 所有页面导入都使用 .tsx 扩展名" -ForegroundColor White
Write-Host "- 所有上下文导入都使用 .tsx 扩展名" -ForegroundColor White
Write-Host "`n按任意键继续..." -ForegroundColor Yellow
Read-Host
