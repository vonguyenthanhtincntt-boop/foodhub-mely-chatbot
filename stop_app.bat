@echo off
chcp 65001 > nul
title Stop FoodHub Services
cd /d "%~dp0"

echo ========================================================
echo         DUNG TAT CA DICH VU FOODHUB (PORT 8000 ^& 3000)
echo ========================================================
echo.

echo Dang giai phong cong 8000 (Backend FastAPI)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8000 ^| findstr LISTENING') do (
    taskkill /f /pid %%a > nul 2>&1
    echo   [x] Da dung process PID: %%a
)

echo.
echo Dang giai phong cong 3000 (Frontend Next.js)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    taskkill /f /pid %%a > nul 2>&1
    echo   [x] Da dung process PID: %%a
)

echo.
echo ========================================================
echo   TAT CA DICH VU DA DUOC DUNG HOAN TOAN!
echo ========================================================
echo.
pause
