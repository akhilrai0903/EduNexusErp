# Tenancy Module - Quick Start Guide

This guide will help you get started with the Tenancy Module in minutes.

## Prerequisites

1. Node.js 18+ installed
2. PostgreSQL running (or use Docker)
3. Environment variables configured

## Step 1: Start the Application

### Option A: Using Docker (Recommended)

```bash
# Start PostgreSQL and Redis
npm run docker:up

# Wait for services to be ready (check health)
docker ps
```

### Option B: Using Local PostgreSQL

Make sure PostgreSQL is running locally on port 5432.

## Step 2: Configure Environment

Create a `.env` file in the root directory:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres123
DB_NAME=school_suite

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h

# Application
NODE_ENV=development
PORT=3000
```

## Step 3: Install Dependencies & Start

```bash
# Install dependencies
npm install

# Start the application in development mode
npm run start:dev
```

The application should now be running on `http://localhost:3000`

## Step 4: Create a Super Admin User

First, you need to create a super admin user to access tenant endpoints.

### Using the Auth API:

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "superadmin@schoolsuite.com",
    "password": "Admin123!",
    "role": "super_admin",
    "tenantId": "00000000-0000-0000-0000-000000000000",
    "schoolId": "00000000-0000-0000-0000-000000000000",
    "firstName": "Super",
    "lastName": "Admin",
    "phoneNumber": "+1234567890"
  }'
```

**Note:** For the initial super admin, you can use dummy UUIDs for tenantId and schoolId.

### Login to Get JWT Token:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "superadmin@schoolsuite.com",
    "password": "Admin123!",
    "tenantId": "00000000-0000-0000-0000-000000000000",
    "schoolId": "00000000-0000-0000-0000-000000000000"
  }'
```

**Response:**
```json
{
  "user": { ... },
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": "24h"
}
```

**Save the `accessToken`** - you'll need it for all subsequent requests!

## Step 5: Create Your First Tenant

Now let's create your first tenant organization:

```bash
curl -X POST http://localhost:3000/tenancy/tenants \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{
    "name": "Greenwood Education Network",
    "subdomain": "greenwood",
    "domain": "greenwood-edu.com",
    "contactEmail": "admin@greenwood-edu.com",
    "contactPhone": "+1234567890",
    "isTrialActive": true,
    "settings": {
      "timezone": "America/New_York",
      "dateFormat": "MM/DD/YYYY",
      "currency": "USD",
      "language": "en"
    },
    "branding": {
      "primaryColor": "#059669",
      "secondaryColor": "#3B82F6"
    }
  }'
```

**Response:**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Greenwood Education Network",
  "subdomain": "greenwood",
  "domain": "greenwood-edu.com",
  "contactEmail": "admin@greenwood-edu.com",
  "isActive": true,
  "isTrialActive": true,
  "trialEndsAt": "2025-11-11T00:00:00.000Z",
  ...
}
```

**Save the tenant `id`** - you'll need it!

## Step 6: Create a School

```bash
curl -X POST http://localhost:3000/tenancy/schools \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{
    "tenantId": "YOUR_TENANT_ID_HERE",
    "name": "Greenwood Elementary School",
    "shortName": "GES",
    "motto": "Growing Minds, Building Futures",
    "address": "456 Oak Avenue",
    "city": "Springfield",
    "state": "NY",
    "country": "USA",
    "postalCode": "12345",
    "phone": "+1234567891",
    "email": "elementary@greenwood-edu.com",
    "principalName": "Dr. Sarah Johnson",
    "principalEmail": "sarah.johnson@greenwood-edu.com",
    "principalPhone": "+1234567892",
    "establishedDate": "1995-08-01"
  }'
```

## Step 7: Create a Subscription

```bash
curl -X POST http://localhost:3000/tenancy/subscriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{
    "tenantId": "YOUR_TENANT_ID_HERE",
    "plan": "standard",
    "startDate": "2025-10-12",
    "endDate": "2026-10-12",
    "amount": 4999.99,
    "paymentMethod": "credit_card",
    "transactionId": "txn_123456789",
    "billingInfo": {
      "billingCycle": "annual",
      "autoRenew": true,
      "paymentGateway": "stripe"
    }
  }'
```

## Step 8: Test the APIs

### Get All Tenants
```bash
curl -X GET http://localhost:3000/tenancy/tenants \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### Get Tenant Statistics
```bash
curl -X GET http://localhost:3000/tenancy/tenants/YOUR_TENANT_ID/statistics \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### Get Subscription Limits
```bash
curl -X GET http://localhost:3000/tenancy/tenants/YOUR_TENANT_ID/subscription/limits \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### Get All Schools
```bash
curl -X GET http://localhost:3000/tenancy/schools?tenantId=YOUR_TENANT_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### Search Tenants
```bash
curl -X GET "http://localhost:3000/tenancy/tenants?search=Greenwood&isActive=true" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

## Step 9: Using Postman or Thunder Client (VS Code)

### Import Collection

Create a new collection with these requests:

1. **Auth - Register Super Admin**
   - Method: `POST`
   - URL: `http://localhost:3000/auth/register`
   - Body: (see Step 4)

2. **Auth - Login**
   - Method: `POST`
   - URL: `http://localhost:3000/auth/login`
   - Body: (see Step 4)
   - Save response token to environment variable

3. **Tenancy - Create Tenant**
   - Method: `POST`
   - URL: `http://localhost:3000/tenancy/tenants`
   - Headers: `Authorization: Bearer {{token}}`
   - Body: (see Step 5)

4. **Tenancy - Get All Tenants**
   - Method: `GET`
   - URL: `http://localhost:3000/tenancy/tenants`
   - Headers: `Authorization: Bearer {{token}}`

5. **Tenancy - Create School**
   - Method: `POST`
   - URL: `http://localhost:3000/tenancy/schools`
   - Headers: `Authorization: Bearer {{token}}`
   - Body: (see Step 6)

## Common Issues & Solutions

### Issue 1: "Unauthorized" Error
**Solution:** Make sure you're including the JWT token in the Authorization header:
```
Authorization: Bearer your-token-here
```

### Issue 2: "Subdomain already exists"
**Solution:** Choose a different subdomain. Subdomains must be unique across all tenants.

### Issue 3: "Cannot create school for inactive tenant"
**Solution:** Make sure the tenant's `isActive` flag is set to `true`.

### Issue 4: Database Connection Error
**Solution:** Check that PostgreSQL is running and credentials in `.env` are correct.

### Issue 5: "Role not found" Error
**Solution:** Make sure you're using the correct role enum values: `super_admin`, `admin`, `teacher`, etc.

## GraphQL Alternative

If you prefer GraphQL, you can access the GraphQL Playground at:
```
http://localhost:3000/graphql
```

## Next Steps

Now that you have the Tenancy Module running:

1. ✅ Create tenants and schools
2. ✅ Set up subscriptions
3. ⏭️ Implement the SIS (Student Information System) module
4. ⏭️ Implement the Academics module
5. ⏭️ Implement the Finance module
6. ⏭️ Build out remaining modules

## Useful Commands

```bash
# Start development server with watch mode
npm run start:dev

# Run tests
npm run test

# Check database connection
npm run test:e2e

# View Docker logs
npm run docker:logs

# Stop Docker services
npm run docker:down

# Reset Docker services with fresh data
npm run docker:reset
```

## Testing Checklist

- [ ] Super admin user created and can login
- [ ] JWT token received and valid
- [ ] Tenant created successfully
- [ ] School created under tenant
- [ ] Subscription created and active
- [ ] Can retrieve tenant statistics
- [ ] Can retrieve subscription limits
- [ ] Can search and filter tenants/schools
- [ ] Can update tenant/school details
- [ ] Can toggle tenant/school status

## Support

If you encounter any issues:
1. Check the application logs in the console
2. Verify environment variables are correct
3. Ensure PostgreSQL is running
4. Check that ports 3000, 5432, and 6379 are available
5. Review the main [Tenancy README](./README.md) for detailed documentation

---

**Congratulations!** 🎉 You've successfully set up and tested the Tenancy Module. You're now ready to continue building the School Suite application!

