# Tenancy Module Documentation

## Overview

The Tenancy Module manages multi-tenant organizations, schools, and subscriptions within the School Suite application. It provides complete CRUD operations for tenants, schools, and subscription management.

## Features

✅ **Complete CRUD Operations** for Tenants, Schools, and Subscriptions  
✅ **Multi-tenancy Support** with tenant isolation  
✅ **Subscription Management** with flexible plans and limits  
✅ **Trial Period Support** for new tenants  
✅ **Role-Based Access Control** (RBAC) on all endpoints  
✅ **Search and Filtering** capabilities  
✅ **Soft Delete** support  
✅ **Status Management** (activate/deactivate)  
✅ **Statistics and Analytics**  

## Architecture

```
Tenant (1) ──→ (N) Schools
Tenant (1) ──→ (N) Subscriptions
School (N) ──→ (1) Tenant
Subscription (N) ──→ (1) Tenant
```

## Entities

### Tenant
- **Purpose**: Top-level organization (e.g., "ABC Education Group")
- **Key Fields**: name, subdomain, domain, contactEmail, branding, settings, trial info
- **Relations**: Has many Schools and Subscriptions

### School
- **Purpose**: Individual schools within a tenant
- **Key Fields**: name, address, principal info, academic settings, fee settings
- **Relations**: Belongs to one Tenant

### Subscription
- **Purpose**: Manages tenant subscription plans and limits
- **Key Fields**: plan, status, dates, limits (students, staff, storage), features
- **Relations**: Belongs to one Tenant

## Subscription Plans

| Plan | Student Limit | Staff Limit | Storage (GB) | Key Features |
|------|--------------|-------------|--------------|--------------|
| **Basic** | 100 | 10 | 5 | Student management, attendance, basic reports |
| **Standard** | 500 | 50 | 20 | + Exams, fees, parent portal |
| **Premium** | 2,000 | 200 | 100 | + Staff, library, transport, hostel, CBT, analytics |
| **Enterprise** | 10,000 | 1,000 | 500 | + API access, custom integrations, priority support, white-label |
| **Custom** | Variable | Variable | Variable | Fully customizable |

## API Endpoints

### Tenant Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/tenancy/tenants` | SUPER_ADMIN | Create new tenant |
| `GET` | `/tenancy/tenants` | SUPER_ADMIN, ADMIN | List all tenants |
| `GET` | `/tenancy/tenants/:id` | SUPER_ADMIN, ADMIN | Get tenant by ID |
| `GET` | `/tenancy/tenants/subdomain/:subdomain` | SUPER_ADMIN, ADMIN | Get tenant by subdomain |
| `PATCH` | `/tenancy/tenants/:id` | SUPER_ADMIN | Update tenant |
| `DELETE` | `/tenancy/tenants/:id` | SUPER_ADMIN | Delete tenant (soft) |
| `PATCH` | `/tenancy/tenants/:id/status` | SUPER_ADMIN | Toggle tenant status |
| `GET` | `/tenancy/tenants/:id/statistics` | SUPER_ADMIN, ADMIN | Get tenant statistics |

### School Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/tenancy/schools` | SUPER_ADMIN, ADMIN | Create new school |
| `GET` | `/tenancy/schools` | SUPER_ADMIN, ADMIN, TEACHER | List all schools |
| `GET` | `/tenancy/schools/:id` | All roles | Get school by ID |
| `GET` | `/tenancy/tenants/:tenantId/schools` | SUPER_ADMIN, ADMIN | Get schools by tenant |
| `PATCH` | `/tenancy/schools/:id` | SUPER_ADMIN, ADMIN | Update school |
| `DELETE` | `/tenancy/schools/:id` | SUPER_ADMIN, ADMIN | Delete school (soft) |
| `PATCH` | `/tenancy/schools/:id/status` | SUPER_ADMIN, ADMIN | Toggle school status |

### Subscription Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/tenancy/subscriptions` | SUPER_ADMIN | Create subscription |
| `GET` | `/tenancy/subscriptions` | SUPER_ADMIN, ADMIN | List subscriptions |
| `GET` | `/tenancy/subscriptions/:id` | SUPER_ADMIN, ADMIN | Get subscription by ID |
| `GET` | `/tenancy/tenants/:tenantId/subscription/active` | SUPER_ADMIN, ADMIN | Get active subscription |
| `PATCH` | `/tenancy/subscriptions/:id` | SUPER_ADMIN | Update subscription |
| `POST` | `/tenancy/subscriptions/:id/cancel` | SUPER_ADMIN | Cancel subscription |
| `POST` | `/tenancy/subscriptions/:id/renew` | SUPER_ADMIN | Renew subscription |
| `GET` | `/tenancy/tenants/:tenantId/subscription/status` | SUPER_ADMIN, ADMIN | Check subscription status |
| `GET` | `/tenancy/tenants/:tenantId/subscription/limits` | SUPER_ADMIN, ADMIN | Get subscription limits |

## Usage Examples

### 1. Create a New Tenant

```typescript
POST /tenancy/tenants
Authorization: Bearer <jwt-token>

{
  "name": "ABC Education Group",
  "subdomain": "abc-edu",
  "domain": "abc-education.com",
  "contactEmail": "admin@abc-education.com",
  "contactPhone": "+1234567890",
  "isTrialActive": true,
  "settings": {
    "timezone": "America/New_York",
    "dateFormat": "MM/DD/YYYY",
    "currency": "USD",
    "language": "en"
  },
  "branding": {
    "primaryColor": "#3B82F6",
    "secondaryColor": "#10B981"
  }
}
```

**Response:**
```json
{
  "id": "uuid-here",
  "name": "ABC Education Group",
  "subdomain": "abc-edu",
  "domain": "abc-education.com",
  "contactEmail": "admin@abc-education.com",
  "isActive": true,
  "isTrialActive": true,
  "trialEndsAt": "2025-11-11T00:00:00.000Z",
  "createdAt": "2025-10-12T00:00:00.000Z",
  "updatedAt": "2025-10-12T00:00:00.000Z"
}
```

### 2. Create a School Under Tenant

```typescript
POST /tenancy/schools
Authorization: Bearer <jwt-token>

{
  "tenantId": "tenant-uuid-here",
  "name": "ABC Primary School",
  "shortName": "ABC Primary",
  "motto": "Excellence in Education",
  "address": "123 Main Street",
  "city": "New York",
  "state": "NY",
  "country": "USA",
  "postalCode": "10001",
  "phone": "+1234567891",
  "email": "primary@abc-education.com",
  "principalName": "John Doe",
  "principalEmail": "john.doe@abc-education.com",
  "principalPhone": "+1234567892",
  "establishedDate": "2000-01-01"
}
```

### 3. Create a Subscription

```typescript
POST /tenancy/subscriptions
Authorization: Bearer <jwt-token>

{
  "tenantId": "tenant-uuid-here",
  "plan": "premium",
  "startDate": "2025-10-12",
  "endDate": "2026-10-12",
  "amount": 9999.99,
  "paymentMethod": "credit_card",
  "billingInfo": {
    "billingCycle": "annual",
    "autoRenew": true,
    "paymentGateway": "stripe"
  }
}
```

### 4. Get Tenant Statistics

```typescript
GET /tenancy/tenants/:id/statistics
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "totalSchools": 3,
  "activeSchools": 2,
  "hasActiveSubscription": true,
  "subscriptionPlan": "premium",
  "subscriptionExpiresAt": "2026-10-12T00:00:00.000Z"
}
```

### 5. Check Subscription Limits

```typescript
GET /tenancy/tenants/:tenantId/subscription/limits
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "studentLimit": 2000,
  "staffLimit": 200,
  "storageLimit": 100,
  "features": [
    "student_management",
    "attendance",
    "basic_reports",
    "exams",
    "fee_management",
    "parent_portal",
    "staff_management",
    "library",
    "transport",
    "hostel",
    "cbt",
    "analytics"
  ]
}
```

### 6. Search Tenants

```typescript
GET /tenancy/tenants?search=ABC&isActive=true
Authorization: Bearer <jwt-token>
```

### 7. Filter Schools

```typescript
GET /tenancy/schools?tenantId=tenant-uuid&isActive=true&search=Primary
Authorization: Bearer <jwt-token>
```

### 8. Cancel Subscription

```typescript
POST /tenancy/subscriptions/:id/cancel
Authorization: Bearer <jwt-token>
```

### 9. Renew Subscription

```typescript
POST /tenancy/subscriptions/:id/renew
Authorization: Bearer <jwt-token>

{
  "endDate": "2027-10-12"
}
```

## Service Methods

### TenancyService

#### Tenant Operations
- `createTenant(dto)` - Create new tenant with trial support
- `findAllTenants(filters?)` - Get all tenants with optional filtering
- `findOneTenant(id)` - Get tenant by ID
- `findTenantBySubdomain(subdomain)` - Get tenant by subdomain
- `updateTenant(id, dto)` - Update tenant details
- `removeTenant(id)` - Soft delete tenant
- `toggleTenantStatus(id, isActive)` - Activate/deactivate tenant
- `getTenantStatistics(id)` - Get tenant statistics

#### School Operations
- `createSchool(dto)` - Create new school
- `findAllSchools(tenantId?, filters?)` - Get all schools with filtering
- `findOneSchool(id)` - Get school by ID
- `findSchoolsByTenant(tenantId)` - Get schools by tenant
- `updateSchool(id, dto)` - Update school details
- `removeSchool(id)` - Soft delete school
- `toggleSchoolStatus(id, isActive)` - Activate/deactivate school

#### Subscription Operations
- `createSubscription(dto)` - Create new subscription
- `findAllSubscriptions(tenantId?, filters?)` - Get subscriptions
- `findOneSubscription(id)` - Get subscription by ID
- `findActiveSubscriptionByTenant(tenantId)` - Get active subscription
- `updateSubscription(id, dto)` - Update subscription
- `cancelSubscription(id)` - Cancel subscription
- `renewSubscription(id, endDate)` - Renew subscription
- `hasActiveSubscription(tenantId)` - Check if tenant has active subscription
- `getSubscriptionLimits(tenantId)` - Get subscription limits and features

## Validation Rules

### Tenant
- `name` - Required, unique
- `subdomain` - Required, unique, alphanumeric with hyphens
- `domain` - Required, unique, valid domain format
- `contactEmail` - Required, valid email format

### School
- `tenantId` - Required, valid UUID
- `name` - Required
- `address` - Required
- `email` - Optional, valid email format if provided

### Subscription
- `tenantId` - Required, valid UUID
- `plan` - Required, valid enum value
- `startDate` - Required, valid date
- `endDate` - Required, valid date, must be after startDate
- `amount` - Required, positive number

## Security

### Authentication
All endpoints require JWT authentication via `JwtAuthGuard`.

### Authorization
Role-based access control is enforced via `RolesGuard`:
- **SUPER_ADMIN**: Full access to all operations
- **ADMIN**: Read access + school management
- **TEACHER, STUDENT, PARENT**: Read-only access to schools

### Tenant Isolation
All data is automatically isolated by `tenantId` to ensure data security across tenants.

## Error Handling

### Common Error Responses

**404 Not Found**
```json
{
  "statusCode": 404,
  "message": "Tenant with ID xxx not found",
  "error": "Not Found"
}
```

**409 Conflict**
```json
{
  "statusCode": 409,
  "message": "Subdomain already exists",
  "error": "Conflict"
}
```

**400 Bad Request**
```json
{
  "statusCode": 400,
  "message": "Cannot create school for inactive tenant",
  "error": "Bad Request"
}
```

## Testing

Run tests with:
```bash
npm run test -- tenancy
```

Run e2e tests:
```bash
npm run test:e2e
```

## Best Practices

1. **Always check subscription status** before allowing operations
2. **Use tenant isolation** in all queries
3. **Validate subdomain format** before creating tenants
4. **Set up trial periods** for new tenants
5. **Monitor subscription expiration** and send reminders
6. **Use soft delete** to maintain data integrity
7. **Cache subscription limits** for better performance
8. **Audit log** all tenant and subscription changes

## Integration with Other Modules

The TenancyService is exported and can be used in other modules:

```typescript
import { TenancyService } from './tenancy/tenancy.service';

@Injectable()
export class SomeService {
  constructor(private readonly tenancyService: TenancyService) {}

  async checkLimits(tenantId: string) {
    const limits = await this.tenancyService.getSubscriptionLimits(tenantId);
    // Use limits to enforce restrictions
  }
}
```

## Future Enhancements

- [ ] Webhook support for subscription events
- [ ] Payment gateway integration
- [ ] Email notifications for trial expiration
- [ ] Multi-currency support
- [ ] Usage tracking and billing
- [ ] Custom feature flags per tenant
- [ ] GraphQL resolvers
- [ ] Advanced analytics dashboard

## Support

For issues or questions, refer to the main documentation or contact the development team.

