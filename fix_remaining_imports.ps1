# Fix remaining import paths
Write-Host "Fixing remaining import paths..." -ForegroundColor Green

# Fix StudentManagement.tsx
$studentContent = Get-Content 'StudentManagement.tsx' -Raw
$studentContent = $studentContent -replace "from '\./Students/StudentDataManager'", "from './StudentDataManager'"
$studentContent = $studentContent -replace "from '\./Students/StudentCard'", "from './StudentCard'"
Set-Content 'StudentManagement.tsx' $studentContent

# Fix DataImport.tsx
$dataContent = Get-Content 'DataImport.tsx' -Raw
$dataContent = $dataContent -replace "from '\./Students/StudentDataManager'", "from './StudentDataManager'"
$dataContent = $dataContent -replace "from '\./Students/StudentCard'", "from './StudentCard'"
Set-Content 'DataImport.tsx' $dataContent

# Fix FeeCollection.tsx
$feeContent = Get-Content 'FeeCollection.tsx' -Raw
$feeContent = $feeContent -replace "from '\./Students/StudentDataManager'", "from './StudentDataManager'"
$feeContent = $feeContent -replace "from '\./Students/StudentCard'", "from './StudentCard'"
Set-Content 'FeeCollection.tsx' $feeContent

# Fix Reports.tsx
$reportsContent = Get-Content 'Reports.tsx' -Raw
$reportsContent = $reportsContent -replace "from '\./Students/StudentDataManager'", "from './StudentDataManager'"
$reportsContent = $reportsContent -replace "from '\./Students/StudentCard'", "from './StudentCard'"
Set-Content 'Reports.tsx' $reportsContent

# Fix Settings.tsx
$settingsContent = Get-Content 'Settings.tsx' -Raw
$settingsContent = $settingsContent -replace "from '\./Students/StudentDataManager'", "from './StudentDataManager'"
$settingsContent = $settingsContent -replace "from '\./Students/StudentCard'", "from './StudentCard'"
Set-Content 'Settings.tsx' $settingsContent

# Fix UserGuide.tsx
$guideContent = Get-Content 'UserGuide.tsx' -Raw
$guideContent = $guideContent -replace "from '\./Students/StudentDataManager'", "from './StudentDataManager'"
$guideContent = $guideContent -replace "from '\./Students/StudentCard'", "from './StudentCard'"
Set-Content 'UserGuide.tsx' $guideContent

Write-Host "Remaining import paths fixed!" -ForegroundColor Green
