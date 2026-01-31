@echo off
echo.
echo ========================================
echo   Lumina Quotes - Starting Servers
echo ========================================
echo.

echo [1/2] Starting Backend Server...
start "Lumina Backend" cmd /k "cd server && npm run dev"
timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend...
start "Lumina Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo   Both servers are starting!
echo ========================================
echo.
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:5173
echo.
echo Press any key to close this window...
pause >nul
