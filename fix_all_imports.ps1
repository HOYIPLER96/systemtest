# Fix all imports to use direct file paths (no folders)
Write-Host "Fixing all imports to use direct file paths..." -ForegroundColor Green

# Fix Dashboard.tsx
$dashboardContent = Get-Content 'Dashboard.tsx' -Raw
$dashboardContent = $dashboardContent -replace "from '\.\./components/Dashboard/", "from './"
$dashboardContent = $dashboardContent -replace "from '\.\./components/DataImport/", "from './"
$dashboardContent = $dashboardContent -replace "from '\.\./components/Filters/", "from './"
$dashboardContent = $dashboardContent -replace "from '\.\./components/Collection/", "from './"
$dashboardContent = $dashboardContent -replace "from '\.\./components/Students/", "from './"
Set-Content 'Dashboard.tsx' $dashboardContent

# Fix other page files that might have similar imports
$files = @('StudentManagement.tsx', 'DataImport.tsx', 'FeeCollection.tsx', 'Reports.tsx', 'Settings.tsx', 'UserGuide.tsx')

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        $content = $content -replace "from '\.\./components/", "from './"
        $content = $content -replace "from '\.\./contexts/", "from './"
        $content = $content -replace "from '\.\./pages/", "from './"
        Set-Content $file $content
        Write-Host "Fixed imports in $file" -ForegroundColor Yellow
    }
}

# Fix component files
$componentFiles = @('QuickStats.tsx', 'ExcelUploader.tsx', 'SmartFilters.tsx', 'BatchOperations.tsx', 'StudentDataManager.tsx', 'StudentCard.tsx')

foreach ($file in $componentFiles) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        $content = $content -replace "from '\.\./\.\./components/", "from './"
        $content = $content -replace "from '\.\./\.\./contexts/", "from './"
        $content = $content -replace "from '\.\./\.\./pages/", "from './"
        $content = $content -replace "from '\.\./components/", "from './"
        $content = $content -replace "from '\.\./contexts/", "from './"
        $content = $content -replace "from '\.\./pages/", "from './"
        Set-Content $file $content
        Write-Host "Fixed imports in $file" -ForegroundColor Yellow
    }
}

Write-Host "All imports fixed to use direct file paths!" -ForegroundColor Green
