@echo off
echo Starting School Suite ERP System...
echo ====================================

echo [1/2] Starting Backend API Server (Port 3000)...
start "School Suite - Backend" cmd /k "cd /d %~dp0backend && npm run start:dev"

echo [2/2] Starting Frontend Portal (Port 3001)...
start "School Suite - Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo ====================================
echo Both servers are launching!
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:3001
echo Login:    admin@schoolsuite.com / admin123
echo ====================================
pause
