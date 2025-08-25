# Fix all imports to use absolute paths
Write-Host "Fixing all imports to absolute paths..." -ForegroundColor Green

# Fix App.tsx
$appContent = Get-Content 'src\App.tsx' -Raw
$appContent = $appContent -replace "from '\./components/", "from '/src/components/"
$appContent = $appContent -replace "from '\./pages/", "from '/src/pages/"
$appContent = $appContent -replace "from '\./contexts/", "from '/src/contexts/"
Set-Content 'src\App.tsx' $appContent

# Fix main.tsx
$mainContent = Get-Content 'src\main.tsx' -Raw
$mainContent = $mainContent -replace "from '\./App'", "from '/src/App'"
$mainContent = $mainContent -replace "from '\./index\.css'", "from '/src/index.css'"
Set-Content 'src\main.tsx' $mainContent

# Fix MainLayout.tsx
$layoutContent = Get-Content 'src\components\Layout\MainLayout.tsx' -Raw
$layoutContent = $layoutContent -replace "from '\.\./\.\./contexts/AuthContext'", "from '/src/contexts/AuthContext'"
Set-Content 'src\components\Layout\MainLayout.tsx' $layoutContent

# Fix ProtectedRoute.tsx
$routeContent = Get-Content 'src\components\Auth\ProtectedRoute.tsx' -Raw
$routeContent = $routeContent -replace "from '\.\./\.\./contexts/AuthContext'", "from '/src/contexts/AuthContext'"
Set-Content 'src\components\Auth\ProtectedRoute.tsx' $routeContent

# Fix Login.tsx
$loginContent = Get-Content 'src\pages\Login.tsx' -Raw
$loginContent = $loginContent -replace "from '\.\./contexts/AuthContext'", "from '/src/contexts/AuthContext'"
Set-Content 'src\pages\Login.tsx' $loginContent

Write-Host "All imports fixed to absolute paths!" -ForegroundColor Green
