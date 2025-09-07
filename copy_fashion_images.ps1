# PowerShell script to copy fashion images to the project
# Save this file and run it in PowerShell to copy your images

# Source and destination paths
$sourcePath = "C:\Users\youco\OneDrive\Images\caftan f\"
$destinationPath = "C:\Users\youco\OneDrive\Bureau\evoMarket\store\QeftAN\public\images\fashion\"

# Image mapping (source file to destination file)
$imageMapping = @{
    "_DSC8920 (1).png" = "slide1.jpg"
    "_DSC8920 (2).png" = "slide2.jpg"
    "_DSC8920 (3).png" = "slide3.jpg"
    "_DSC8920 (4).png" = "slide4.jpg"
    "_DSC8920 (5).png" = "slide5.jpg"
    "_DSC8920 (6).png" = "slide6.jpg"
    "_DSC8920 (7).png" = "slide7.jpg"
    "_DSC8920 (8).png" = "slide8.jpg"
    "_DSC8920 (9).png" = "slide9.jpg"
}

# Create destination directory if it doesn't exist
if (-not (Test-Path $destinationPath)) {
    New-Item -ItemType Directory -Force -Path $destinationPath
    Write-Host "Created destination directory: $destinationPath" -ForegroundColor Green
}

# Copy each image with new name
foreach ($sourceFile in $imageMapping.Keys) {
    $sourceFullPath = Join-Path $sourcePath $sourceFile
    $destinationFullPath = Join-Path $destinationPath $imageMapping[$sourceFile]
    
    if (Test-Path $sourceFullPath) {
        Copy-Item $sourceFullPath $destinationFullPath -Force
        Write-Host "Copied: $sourceFile → $($imageMapping[$sourceFile])" -ForegroundColor Green
    }
    else {
        Write-Host "Source file not found: $sourceFullPath" -ForegroundColor Red
    }
}

Write-Host "`nImage copy process completed!" -ForegroundColor Cyan
Write-Host "Images are now available at: $destinationPath" -ForegroundColor Cyan
Write-Host "Your fashion-themed order page should now display these images." -ForegroundColor Cyan
