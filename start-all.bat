@echo off
echo ================================
echo Starting School Suite
echo ================================
echo.

echo Starting Docker services...
docker-compose up -d

echo.
echo Waiting for database to be ready...
timeout /t 5 /nobreak > nul

echo.
echo Starting Backend API...
start "School Suite - Backend" cmd /k "cd backend && npm run start:dev"

echo.
echo Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo.
echo Starting Frontend...
start "School Suite - Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ================================
echo School Suite is starting!
echo ================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:3001
echo.
echo Press any key to exit this window...
pause > nul

