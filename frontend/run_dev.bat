@echo off
chcp 65001 > nul
cd /d "%~dp0"

echo ========================================================
echo   FoodHub Next.js Frontend - Khoi Chay Development Mode
echo ========================================================
echo.
echo [1/2] Dang khoi dong Next.js tai cong 3000...
start /b npm.cmd run dev
timeout /t 3 > nul

echo [2/2] Dang mo trinh duyet tai: http://localhost:3000
start "" "http://localhost:3000"

echo.
echo ========================================================
echo   Next.js App Router dang hoat dong tai: http://localhost:3000
echo   (Nhan Ctrl + C hoac dong cua so de dung server)
echo ========================================================
echo.
pause

