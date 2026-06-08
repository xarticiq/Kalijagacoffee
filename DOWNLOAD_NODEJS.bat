@echo off
echo.
echo ============================================
echo   Node.js Auto-Download Helper
echo ============================================
echo.
echo This will download Node.js for you!
echo.
pause

powershell -ExecutionPolicy Bypass -File "%~dp0download-nodejs.ps1"
