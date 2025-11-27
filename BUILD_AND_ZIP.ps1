# ========================================
# Panda Plus Digital - Build & Zip Script
# ========================================

$ErrorActionPreference = "Stop"

Write-Host "`n╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   Panda Plus Digital - Build Script   ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝`n" -ForegroundColor Cyan

# الانتقال لمجلد المشروع
$projectPath = "F:\Ai Bulid\panda plus\new-ai-agent-of-panda-plus-digital-uae-catalog"
Set-Location $projectPath
Write-Host "✓ Working directory: $projectPath" -ForegroundColor Green

# ========================================
# خطوة 1: تنظيف البناء القديم
# ========================================
Write-Host "`n[1/5] Cleaning old build..." -ForegroundColor Yellow
if (Test-Path "dist") {
    Remove-Item -Path "dist" -Recurse -Force
    Write-Host "  ✓ Old dist folder removed" -ForegroundColor Green
} else {
    Write-Host "  ✓ No old dist folder found" -ForegroundColor Green
}

# ========================================
# خطوة 2: التحقق من الصورة
# ========================================
Write-Host "`n[2/5] Verifying logo files..." -ForegroundColor Yellow
if (Test-Path "src\image\Dark-Mode-Logo.webp") {
    Write-Host "  ✓ Dark Mode logo found" -ForegroundColor Green
} else {
    Write-Host "  ✗ Dark Mode logo missing!" -ForegroundColor Red
    Write-Host "  Copying from source..." -ForegroundColor Yellow
    if (Test-Path "F:\Ai Bulid\panda plus\new-ai\Mode copy.webp") {
        New-Item -ItemType Directory -Path "src\image" -Force | Out-Null
        Copy-Item -Path "F:\Ai Bulid\panda plus\new-ai\Mode copy.webp" -Destination "src\image\Dark-Mode-Logo.webp" -Force
        Write-Host "  ✓ Logo copied successfully" -ForegroundColor Green
    } else {
        Write-Host "  ✗ Source logo not found!" -ForegroundColor Red
        exit 1
    }
}

# ========================================
# خطوة 3: بناء المشروع
# ========================================
Write-Host "`n[3/5] Building Angular project..." -ForegroundColor Yellow
Write-Host "  This may take 1-2 minutes, please wait..." -ForegroundColor Cyan

try {
    npx ng build 2>&1 | Out-Host
    
    if ($LASTEXITCODE -ne 0) {
        throw "Build failed with exit code $LASTEXITCODE"
    }
    
    Write-Host "`n  ✓ Build completed successfully!" -ForegroundColor Green
} catch {
    Write-Host "`n  ✗ Build FAILED!" -ForegroundColor Red
    Write-Host "  Error: $_" -ForegroundColor Red
    exit 1
}

# ========================================
# خطوة 4: التحقق من محتوى dist
# ========================================
Write-Host "`n[4/5] Verifying build output..." -ForegroundColor Yellow
if (-not (Test-Path "dist")) {
    Write-Host "  ✗ dist folder not created!" -ForegroundColor Red
    exit 1
}

$distFiles = Get-ChildItem "dist" -Recurse -File
$distCount = $distFiles.Count
$distSize = ($distFiles | Measure-Object -Property Length -Sum).Sum
$distSizeMB = [math]::Round($distSize / 1MB, 2)

Write-Host "  ✓ Files in dist: $distCount" -ForegroundColor Green
Write-Host "  ✓ Total size: $distSizeMB MB" -ForegroundColor Green

if ($distCount -eq 0) {
    Write-Host "  ✗ dist folder is empty!" -ForegroundColor Red
    exit 1
}

# ========================================
# خطوة 5: إنشاء ملف مضغوط
# ========================================
Write-Host "`n[5/5] Creating zip file..." -ForegroundColor Yellow

# إنشاء مجلد zip
New-Item -ItemType Directory -Path "zip" -Force | Out-Null

# حذف الملف القديم
$zipFileName = "PandaPlus_iOS_Style_$(Get-Date -Format 'yyyyMMdd_HHmmss').zip"
$zipPath = "zip\$zipFileName"

if (Test-Path $zipPath) {
    Remove-Item -Path $zipPath -Force
}

# ضغط الملفات
try {
    Compress-Archive -Path "dist\*" -DestinationPath $zipPath -CompressionLevel Optimal -Force
    Write-Host "  ✓ Compression completed" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Compression failed: $_" -ForegroundColor Red
    exit 1
}

# التحقق من الملف المضغوط
if (Test-Path $zipPath) {
    $zipFile = Get-Item $zipPath
    $zipSizeMB = [math]::Round($zipFile.Length / 1MB, 2)
    
    Write-Host "`n╔════════════════════════════════════════╗" -ForegroundColor Green
    Write-Host "║          BUILD SUCCESSFUL!            ║" -ForegroundColor Green
    Write-Host "╚════════════════════════════════════════╝" -ForegroundColor Green
    Write-Host "`nFile Details:" -ForegroundColor Cyan
    Write-Host "  Name: $zipFileName" -ForegroundColor White
    Write-Host "  Size: $zipSizeMB MB ($($zipFile.Length) bytes)" -ForegroundColor White
    Write-Host "  Location: $($zipFile.FullName)" -ForegroundColor White
    Write-Host "`n✓ Ready to upload to Hostinger!" -ForegroundColor Green
    
    # فتح مجلد zip
    Write-Host "`nOpening zip folder..." -ForegroundColor Yellow
    Start-Process explorer "zip"
    
} else {
    Write-Host "`n✗ Zip file was not created!" -ForegroundColor Red
    exit 1
}

Write-Host "`n╔════════════════════════════════════════╗" -ForegroundColor Magenta
Write-Host "║              COMPLETED!               ║" -ForegroundColor Magenta
Write-Host "╚════════════════════════════════════════╝`n" -ForegroundColor Magenta

