@echo off
echo ========================================
echo   Connect to GitHub - xarticiq
echo ========================================
echo.
echo This script will connect your project to GitHub!
echo.
echo BEFORE running this:
echo 1. Create a repository on GitHub named: kalijaga-ordering-system
echo 2. Get your Personal Access Token ready
echo.
echo Repository URL: https://github.com/xarticiq/kalijaga-ordering-system
echo.
pause
echo.

echo Step 1: Connecting to your GitHub repository...
git remote add origin https://github.com/xarticiq/kalijaga-ordering-system.git

echo.
echo Step 2: Setting branch to main...
git branch -M main

echo.
echo Step 3: Pushing to GitHub...
echo.
echo You will be prompted for credentials:
echo Username: xarticiq
echo Password: [Your Personal Access Token]
echo.
git push -u origin main

echo.
echo ========================================
if %ERRORLEVEL% EQU 0 (
    echo SUCCESS! Your code is now on GitHub!
    echo.
    echo View it at: https://github.com/xarticiq/kalijaga-ordering-system
) else (
    echo FAILED! Please check the error above.
    echo.
    echo Common issues:
    echo 1. Repository doesn't exist - Create it at github.com/new
    echo 2. Wrong credentials - Use your Personal Access Token
    echo 3. Remote already exists - Run: git remote remove origin
)
echo ========================================
echo.
pause
