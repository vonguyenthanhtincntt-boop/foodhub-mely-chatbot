@echo off
chcp 65001 > nul
title FoodHub 1-Click Launcher
cd /d "%~dp0"

echo ========================================================
echo     FOODHUB DELIVERY ^& CHATBOT MELY - 1-CLICK LAUNCHER
echo ========================================================
echo.

:: 1. Kiem tra dich vu Ollama
echo [1/3] Kiem tra dich vu AI Ollama...
curl -s http://127.0.0.1:11434/api/tags > nul 2>&1
if %errorlevel% neq 0 (
    echo [!] Ollama chua chay. Dang thu khoi dong Ollama...
    if exist "%LOCALAPPDATA%\Programs\Ollama\ollama app.exe" (
        start "" "%LOCALAPPDATA%\Programs\Ollama\ollama app.exe"
        timeout /t 3 > nul
    ) else (
        echo [!] Khong tim thay Ollama app. Vui long chay 'ollama serve' thu cong neu can!
    )
) else (
    echo [OK] Ollama da san sang hoat dong.
)
echo.

:: 2. Khoi dong Backend FastAPI (Port 8000)
echo [2/3] Dang khoi dong Backend API tai cong 8000...
start "FoodHub Backend [Port 8000]" cmd /k "cd /d "%~dp0backend" && uvicorn server:app --reload --port 8000"
timeout /t 2 > nul
echo [OK] Backend da duoc khoi dong.
echo.

:: 3. Khoi dong Frontend Next.js (Port 3000)
echo [3/3] Dang khoi dong Frontend Next.js tai cong 3000...
start "FoodHub Frontend [Port 3000]" cmd /k "cd /d "%~dp0frontend" && npm.cmd run dev"
timeout /t 3 > nul
echo [OK] Frontend da duoc khoi dong.
echo.

:: 4. Tu dong mo trinh duyet
echo Dang mo ung dung tren trinh duyet...
start "" "http://localhost:3000"

echo.
echo ========================================================
echo   HE THONG DA KHOI CHAY THANH CONG!
echo   - Frontend:  http://localhost:3000
echo   - Backend:   http://127.0.0.1:8000 (API Docs: /docs)
echo   - Chatbot:   Mely (Qwen 2.5:7b)
echo.
echo   * De dung he thong, ban chi can dong cac cua so CMD
echo     hoac chay file 'stop_app.bat'.
echo ========================================================
echo.
pause
