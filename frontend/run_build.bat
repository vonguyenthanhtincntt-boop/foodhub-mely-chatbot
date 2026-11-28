@echo off
chcp 65001 > nul
cd /d "%~dp0"

echo ========================================================
echo   FoodHub Next.js Frontend - Build & Chay Production
echo ========================================================
echo.
echo [1/2] Dang chay build production...
call npm.cmd run build
if %errorlevel% neq 0 (
    echo.
    echo [LOI] Qua trinh build that bai!
    pause
    exit /b %errorlevel%
)

echo.
echo [2/2] Dang khoi dong server production tai cong 3000...
start /b npm.cmd run start
timeout /t 3 > nul
start "" "http://localhost:3000"

echo.
echo ========================================================
echo   FoodHub Production dang hoat dong tai: http://localhost:3000
echo   (Nhan Ctrl + C hoac dong cua so de dung server)
echo ========================================================
echo.
pause

