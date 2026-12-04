# Tenancy Module - Comprehensive Testing Guide

## Test Scenarios & Manual Testing

### Prerequisites
- Application running on `http://localhost:3000`
- Postman collection imported
- Super admin credentials available

---

## Test Scenario 1: Tenant Management

### TC-001: Create Tenant with Trial
**Objective**: Verify tenant creation with automatic trial period

**Steps**:
1. Login as super admin
2. POST `/tenancy/tenants` with:
```json
{
  "name": "ABC Education Group",
  "subdomain": "abc-edu",
  "domain": "abc-education.com",
  "contactEmail": "admin@abc-education.com",
  "isTrialActive": true
}
```

**Expected Result**:
- Status: 201 Created
- Response contains tenant ID
- `trialEndsAt` is 30 days from now
- `isActive` is true

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-002: Duplicate Subdomain Prevention
**Objective**: Verify subdomain uniqueness validation

**Steps**:
1. Create tenant with subdomain "test-edu"
2. Attempt to create another tenant with same subdomain

**Expected Result**:
- Second request returns 409 Conflict
- Error message: "Subdomain already exists"

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-003: Search Tenants
**Objective**: Verify tenant search functionality

**Steps**:
1. Create 3 tenants: "ABC Edu", "XYZ Schools", "ABC Academy"
2. GET `/tenancy/tenants?search=ABC`

**Expected Result**:
- Returns only 2 tenants with "ABC" in name
- Ordered by creation date (newest first)

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-004: Get Tenant Statistics
**Objective**: Verify statistics calculation

**Steps**:
1. Create tenant
2. Create 3 schools (2 active, 1 inactive)
3. Create subscription
4. GET `/tenancy/tenants/{id}/statistics`

**Expected Result**:
```json
{
  "totalSchools": 3,
  "activeSchools": 2,
  "hasActiveSubscription": true,
  "subscriptionPlan": "standard",
  "subscriptionExpiresAt": "2026-10-12"
}
```

**Test Data**: ✅ Pass / ❌ Fail

---

## Test Scenario 2: School Management

### TC-101: Create School Under Tenant
**Objective**: Verify school creation

**Steps**:
1. Create tenant
2. POST `/tenancy/schools` with:
```json
{
  "tenantId": "{tenant-id}",
  "name": "ABC Primary School",
  "address": "123 Main St",
  "city": "New York",
  "principalName": "Dr. Jane Smith",
  "principalEmail": "jane.smith@abc-edu.com"
}
```

**Expected Result**:
- Status: 201 Created
- Default academic/fee settings populated
- School linked to tenant

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-102: Cannot Create School for Inactive Tenant
**Objective**: Verify tenant status validation

**Steps**:
1. Create tenant
2. Deactivate tenant (PATCH `/tenancy/tenants/{id}/status` with `isActive: false`)
3. Attempt to create school

**Expected Result**:
- Status: 400 Bad Request
- Error: "Cannot create school for inactive tenant"

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-103: Filter Schools by Tenant
**Objective**: Verify tenant isolation

**Steps**:
1. Create 2 tenants
2. Create 2 schools under tenant A
3. Create 1 school under tenant B
4. GET `/tenancy/schools?tenantId={tenant-A-id}`

**Expected Result**:
- Returns only 2 schools from tenant A
- Tenant B school not included

**Test Data**: ✅ Pass / ❌ Fail

---

## Test Scenario 3: Subscription Management

### TC-201: Create Standard Subscription
**Objective**: Verify subscription creation with default limits

**Steps**:
1. POST `/tenancy/subscriptions` with:
```json
{
  "tenantId": "{tenant-id}",
  "plan": "standard",
  "startDate": "2025-01-01",
  "endDate": "2026-01-01",
  "amount": 4999.99
}
```

**Expected Result**:
- Status: 201 Created
- `studentLimit`: 500
- `staffLimit`: 50
- `storageLimit`: 20
- Features array includes: student_management, exams, fees, etc.

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-202: Check Active Subscription
**Objective**: Verify active subscription detection

**Steps**:
1. Create subscription with end date in future
2. GET `/tenancy/tenants/{id}/subscription/status`

**Expected Result**:
```json
{
  "hasActiveSubscription": true
}
```

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-203: Expired Subscription Detection
**Objective**: Verify expired subscription handling

**Steps**:
1. Create subscription with end date in past
2. GET `/tenancy/tenants/{id}/subscription/status`

**Expected Result**:
- `hasActiveSubscription`: false
- Subscription status updated to "expired"

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-204: Get Subscription Limits
**Objective**: Verify limits retrieval

**Steps**:
1. Create premium subscription
2. GET `/tenancy/tenants/{id}/subscription/limits`

**Expected Result**:
```json
{
  "studentLimit": 2000,
  "staffLimit": 200,
  "storageLimit": 100,
  "features": ["student_management", "attendance", ...]
}
```

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-205: Renew Subscription
**Objective**: Verify subscription renewal

**Steps**:
1. Create expiring subscription
2. POST `/tenancy/subscriptions/{id}/renew` with:
```json
{
  "endDate": "2027-12-31"
}
```

**Expected Result**:
- Status updated to "active"
- End date updated
- `lastPaymentDate` set to current date

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-206: Cancel Subscription
**Objective**: Verify subscription cancellation

**Steps**:
1. Create active subscription
2. POST `/tenancy/subscriptions/{id}/cancel`

**Expected Result**:
- Status changed to "cancelled"
- Subscription still retrievable

**Test Data**: ✅ Pass / ❌ Fail

---

## Test Scenario 4: Access Control

### TC-301: SUPER_ADMIN Can Create Tenant
**Objective**: Verify role-based access

**Steps**:
1. Login as SUPER_ADMIN
2. POST `/tenancy/tenants`

**Expected Result**:
- Status: 201 Created

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-302: ADMIN Cannot Create Tenant
**Objective**: Verify role restrictions

**Steps**:
1. Login as ADMIN
2. POST `/tenancy/tenants`

**Expected Result**:
- Status: 403 Forbidden

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-303: TEACHER Can View Schools
**Objective**: Verify read-only access

**Steps**:
1. Login as TEACHER
2. GET `/tenancy/schools`

**Expected Result**:
- Status: 200 OK
- Can view schools

**Test Data**: ✅ Pass / ❌ Fail

---

## Test Scenario 5: Edge Cases

### TC-401: Very Long Tenant Name
**Objective**: Verify input validation

**Steps**:
1. POST tenant with 500 character name

**Expected Result**:
- Either accepted or proper validation error
- No system crash

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-402: Special Characters in Subdomain
**Objective**: Verify subdomain validation

**Steps**:
1. POST tenant with subdomain "test@edu#"

**Expected Result**:
- 400 Bad Request with validation error

**Test Data**: ✅ Pass / ❌ Fail

---

### TC-403: SQL Injection Prevention
**Objective**: Verify security

**Steps**:
1. POST tenant with subdomain: `'; DROP TABLE tenants; --`

**Expected Result**:
- Request safely handled
- No database modification
- Validation error returned

**Test Data**: ✅ Pass / ❌ Fail

---

## Performance Tests

### PT-001: Create 100 Tenants
**Objective**: Verify bulk operation performance

**Steps**:
1. Create script to POST 100 tenants
2. Measure total time

**Expected Result**:
- Completes in < 30 seconds
- All tenants created successfully

**Test Data**: ✅ Pass / ❌ Fail / Time: _____

---

### PT-002: Search in 1000 Tenants
**Objective**: Verify search performance

**Steps**:
1. Create 1000 tenants
2. Search for specific tenant

**Expected Result**:
- Response time < 500ms
- Correct results returned

**Test Data**: ✅ Pass / ❌ Fail / Time: _____

---

## Integration Tests

### INT-001: Complete Tenant Setup Flow
**Objective**: Verify end-to-end workflow

**Steps**:
1. Create tenant
2. Create subscription
3. Create school
4. Get statistics
5. Verify all data consistent

**Expected Result**:
- All operations succeed
- Data properly linked
- Statistics accurate

**Test Data**: ✅ Pass / ❌ Fail

---

### INT-002: Tenant Lifecycle
**Objective**: Verify complete tenant management

**Steps**:
1. Create tenant (trial)
2. Create schools
3. Upgrade to paid subscription
4. Deactivate tenant
5. Reactivate tenant
6. Verify access throughout

**Expected Result**:
- Trial works correctly
- Upgrade successful
- Deactivation prevents new schools
- Reactivation restores access

**Test Data**: ✅ Pass / ❌ Fail

---

## Automated Test Execution

### Run Unit Tests
```bash
npm run test -- tenancy
```

### Run E2E Tests
```bash
npm run test:e2e
```

### Run Test Coverage
```bash
npm run test:cov
```

---

## Test Summary

| Category | Total | Passed | Failed | Skipped |
|----------|-------|--------|--------|---------|
| Tenant Management | 4 | | | |
| School Management | 3 | | | |
| Subscription | 6 | | | |
| Access Control | 3 | | | |
| Edge Cases | 3 | | | |
| Performance | 2 | | | |
| Integration | 2 | | | |
| **TOTAL** | **23** | | | |

---

## Bug Report Template

**Bug ID**: BUG-XXX  
**Test Case**: TC-XXX  
**Severity**: Critical / High / Medium / Low  
**Description**:  
**Steps to Reproduce**:  
**Expected Result**:  
**Actual Result**:  
**Environment**: Dev / Staging / Production  
**Screenshots**: (if applicable)  
**Logs**: (if applicable)

---

## Notes

- Always test with fresh database for accurate results
- Use different email addresses for each tenant
- Document any deviations from expected results
- Report all bugs immediately
- Keep test data organized

---

**Last Updated**: October 12, 2025  
**Test Performed By**: _____________  
**Date**: _____________  
**Build Version**: _____________

