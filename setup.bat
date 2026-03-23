@echo off
echo ==========================================
echo    Redressal System Setup Script
echo ==========================================

echo.
echo [1/3] Checking Node.js installation...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js is not installed! Please install Node.js from https://nodejs.org/
    pause
    exit /b
)
echo Node.js is installed.

echo.
echo [2/3] Installing Server Dependencies...
cd server
if exist package.json (
    call npm install
) else (
    echo Error: server/package.json not found!
)
cd ..

echo.
echo [3/3] Installing Frontend Dependencies...
cd grievance-frontend
if exist package.json (
    call npm install
) else (
    echo Error: grievance-frontend/package.json not found!
)
cd ..

echo.
echo ==========================================
echo    Setup Complete!
echo ==========================================
echo.
echo To run the project:
echo 1. Backend: Open a terminal in 'server' folder and run 'npm run dev'
echo 2. Frontend: Open a terminal in 'grievance-frontend' folder and run 'npm run dev'
echo.
pause
