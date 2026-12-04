@echo off
set DB_HOST=localhost
set DB_PORT=5432
set DB_USER=postgres
set DB_PASSWORD=postgres123
set DB_NAME=school_suite
set NODE_ENV=development
set PORT=3000
set USE_SQLITE=false

echo Starting School Suite Application...
echo Database: PostgreSQL at %DB_HOST%:%DB_PORT%
echo Database Name: %DB_NAME%
echo.

npm run start:dev
