# Fix import paths
Write-Host "Fixing import paths..." -ForegroundColor Green

# Fix App.tsx
$appContent = Get-Content 'src\App.tsx' -Raw
$appContent = $appContent -replace "from '\./components/([^']+)'", "from './components/`$1.tsx'"
$appContent = $appContent -replace "from '\./pages/([^']+)'", "from './pages/`$1.tsx'"
$appContent = $appContent -replace "from '\./contexts/([^']+)'", "from './contexts/`$1.tsx'"
Set-Content 'src\App.tsx' $appContent

# Fix main.tsx
$mainContent = Get-Content 'src\main.tsx' -Raw
$mainContent = $mainContent -replace "from '\./App'", "from './App.tsx'"
Set-Content 'src\main.tsx' $mainContent

# Fix MainLayout.tsx
$layoutContent = Get-Content 'src\components\Layout\MainLayout.tsx' -Raw
$layoutContent = $layoutContent -replace "from '\.\./\.\./contexts/AuthContext'", "from '../../contexts/AuthContext.tsx'"
Set-Content 'src\components\Layout\MainLayout.tsx' $layoutContent

# Fix ProtectedRoute.tsx
$routeContent = Get-Content 'src\components\Auth\ProtectedRoute.tsx' -Raw
$routeContent = $routeContent -replace "from '\.\./\.\./contexts/AuthContext'", "from '../../contexts/AuthContext.tsx'"
Set-Content 'src\components\Auth\ProtectedRoute.tsx' $routeContent

# Fix Login.tsx
$loginContent = Get-Content 'src\pages\Login.tsx' -Raw
$loginContent = $loginContent -replace "from '\.\./contexts/AuthContext'", "from '../contexts/AuthContext.tsx'"
Set-Content 'src\pages\Login.tsx' $loginContent

Write-Host "Import paths fixed!" -ForegroundColor Green
