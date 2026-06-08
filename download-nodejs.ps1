# Node.js Auto-Download Script
Write-Host "============================================" -ForegroundColor Green
Write-Host "  Downloading Node.js for You..." -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""

# Set download URL for Node.js LTS
$nodeVersion = "v20.11.0"
$url = "https://nodejs.org/dist/$nodeVersion/node-$nodeVersion-x64.msi"
$output = "$env:USERPROFILE\Downloads\nodejs-installer.msi"

Write-Host "Downloading from: $url" -ForegroundColor Cyan
Write-Host "Saving to: $output" -ForegroundColor Cyan
Write-Host ""
Write-Host "Please wait..." -ForegroundColor Yellow

try {
    # Download Node.js
    Invoke-WebRequest -Uri $url -OutFile $output -UseBasicParsing
    
    Write-Host ""
    Write-Host "✅ Download Complete!" -ForegroundColor Green
    Write-Host ""
    Write-Host "============================================" -ForegroundColor Green
    Write-Host "  NEXT STEPS (IMPORTANT!):" -ForegroundColor Green
    Write-Host "============================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "1. The installer is saved in your Downloads folder" -ForegroundColor Yellow
    Write-Host "   Location: $output" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "2. Open the installer and click through it" -ForegroundColor Yellow
    Write-Host "   (Just click Next, Next, Install)" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "3. RESTART your computer after installation" -ForegroundColor Red
    Write-Host "   (This is REQUIRED!)" -ForegroundColor Red
    Write-Host ""
    Write-Host "4. After restart, double-click START.bat" -ForegroundColor Yellow
    Write-Host "   in the d:\kj folder" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "============================================" -ForegroundColor Green
    Write-Host ""
    
    # Ask if user wants to open the installer now
    $response = Read-Host "Do you want to open the installer now? (Y/N)"
    if ($response -eq "Y" -or $response -eq "y") {
        Write-Host ""
        Write-Host "Opening installer..." -ForegroundColor Green
        Start-Process $output
        Write-Host ""
        Write-Host "✅ Installer opened! Follow the prompts." -ForegroundColor Green
        Write-Host "   Remember to RESTART your computer when done!" -ForegroundColor Red
    }
    else {
        Write-Host ""
        Write-Host "No problem! The installer is in your Downloads folder." -ForegroundColor Cyan
        Write-Host "Run it whenever you're ready!" -ForegroundColor Cyan
    }
    
} catch {
    Write-Host ""
    Write-Host "❌ Download failed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please download manually from: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host "Click the big green LTS button" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Error details: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "Press any key to close..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
