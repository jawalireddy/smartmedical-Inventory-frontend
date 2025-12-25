@echo off
echo ===================================================
echo   STARTING SMART INVENTORY DASHBOARD...
echo ===================================================
echo.
echo 1. Checking for updates...
call npm install
echo.
echo 2. Starting the Dashboard Server...
echo.
echo   [ IMPORTANT ]
echo   When the server starts, you will see a link like:
echo   http://localhost:5173
echo.
echo   CTRL+CLICK that link to open your dashboard!
echo.
call npm run dev
pause
