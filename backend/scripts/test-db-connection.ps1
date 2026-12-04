# Set environment variables for database connection
$env:DB_HOST="localhost"
$env:DB_PORT="5432"
$env:DB_USER="postgres"
$env:DB_PASSWORD="postgres123"
$env:DB_NAME="school_suite"
$env:JWT_SECRET="your-super-secret-jwt-key-change-in-production"
$env:JWT_EXPIRES_IN="24h"
$env:NODE_ENV="development"
$env:PORT="3000"

Write-Host "🔌 Environment variables set. Testing database connection..."

# Run the database setup script
node scripts/setup-database.js
