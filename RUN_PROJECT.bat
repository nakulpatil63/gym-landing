@echo off
echo ========================================
echo  EliteFit Gym Landing Page Setup
echo ========================================
echo.

echo Step 1: Installing dependencies...
call npm install

echo.
echo Step 2: Starting development server...
echo.
echo Your landing page will open at: http://localhost:5173
echo.
call npm run dev

pause
