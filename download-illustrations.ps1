# PowerShell Script để tải Illustrations từ unDraw
# Chạy script này trong thư mục gốc của project

$baseUrl = "https://undraw.co/illustrations"
$color = "1A6A73"
$illustrationsPath = "src/assets/illustrations"

# Tạo thư mục nếu chưa tồn tại
$folders = @("hero", "services", "doctors", "about")
foreach ($folder in $folders) {
    $path = "$illustrationsPath/$folder"
    if (!(Test-Path $path)) {
        New-Item -ItemType Directory -Path $path -Force
        Write-Host "Created folder: $path"
    }
}

# Danh sách illustrations cần tải
$illustrations = @{
    "hero" = @("medical-care", "doctors", "medicine")
    "services" = @("medical-research", "scientist", "injured")
    "doctors" = @("doctor", "medical-team")
    "about" = @("healthcare", "medical-stats")
}

# Hàm tải file
function Download-Illustration {
    param($folder, $name)
    
    $url = "$baseUrl/$name.svg?color=$color"
    $outputPath = "$illustrationsPath/$folder/$name.svg"
    
    try {
        Write-Host "Downloading: $name.svg to $folder/"
        Invoke-WebRequest -Uri $url -OutFile $outputPath
        Write-Host "✓ Downloaded: $name.svg" -ForegroundColor Green
    }
    catch {
        Write-Host "✗ Failed to download: $name.svg" -ForegroundColor Red
        Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    }
}

# Tải tất cả illustrations
Write-Host "Starting download of illustrations..." -ForegroundColor Yellow
Write-Host "Color: #$color" -ForegroundColor Cyan

foreach ($folder in $illustrations.Keys) {
    Write-Host "`nDownloading $folder illustrations..." -ForegroundColor Magenta
    foreach ($name in $illustrations[$folder]) {
        Download-Illustration -folder $folder -name $name
        Start-Sleep -Seconds 1
    }
}

Write-Host "`nDownload completed!" -ForegroundColor Green
Write-Host "Check the illustrations in: $illustrationsPath" -ForegroundColor Cyan 