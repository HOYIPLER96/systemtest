# Fix duplicate .tsx extensions
Write-Host "Fixing duplicate .tsx extensions..." -ForegroundColor Green

# Fix App.tsx
$appContent = Get-Content 'src\App.tsx' -Raw
$appContent = $appContent -replace "\.tsx\.tsx", ""
$appContent = $appContent -replace "\.tsx'", "'"
Set-Content 'src\App.tsx' $appContent

# Fix main.tsx
$mainContent = Get-Content 'src\main.tsx' -Raw
$mainContent = $mainContent -replace "\.tsx'", "'"
Set-Content 'src\main.tsx' $mainContent

# Fix MainLayout.tsx
$layoutContent = Get-Content 'src\components\Layout\MainLayout.tsx' -Raw
$layoutContent = $layoutContent -replace "\.tsx'", "'"
Set-Content 'src\components\Layout\MainLayout.tsx' $layoutContent

# Fix ProtectedRoute.tsx
$routeContent = Get-Content 'src\components\Auth\ProtectedRoute.tsx' -Raw
$routeContent = $routeContent -replace "\.tsx'", "'"
Set-Content 'src\components\Auth\ProtectedRoute.tsx' $routeContent

# Fix Login.tsx
$loginContent = Get-Content 'src\pages\Login.tsx' -Raw
$loginContent = $loginContent -replace "\.tsx'", "'"
Set-Content 'src\pages\Login.tsx' $loginContent

Write-Host "Duplicate .tsx extensions fixed!" -ForegroundColor Green
