@echo off
echo ================================
echo   Push to GitHub Helper
echo ================================
echo.
echo Current status:
echo --------------------------------
git status
echo.
echo ================================
echo.

set /p message="Enter commit message (or press Enter to skip if no changes): "

if "%message%"=="" (
    echo.
    echo No commit message provided. Pushing existing commits...
    git push
) else (
    echo.
    echo Adding all changes...
    git add .
    
    echo Committing with message: "%message%"
    git commit -m "%message%"
    
    echo Pushing to GitHub...
    git push
)

echo.
echo ================================
if %ERRORLEVEL% EQU 0 (
    echo ✓ Successfully pushed to GitHub!
) else (
    echo ✗ Push failed. Check the error above.
    echo.
    echo Common fixes:
    echo 1. Make sure you've run: git remote add origin [YOUR-REPO-URL]
    echo 2. Make sure you've set up authentication
    echo 3. Check GITHUB_SETUP.md for detailed instructions
)
echo ================================
echo.
pause
