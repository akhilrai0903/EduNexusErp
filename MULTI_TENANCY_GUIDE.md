# 🏢 Multi-Tenancy Management Guide

## 📋 Overview

Your School Suite supports **multi-tenancy**, allowing you to manage multiple organizations (tenants), each with multiple schools, from a single super admin dashboard.

---

## 🎯 Multi-Tenancy Architecture

### **Hierarchy:**
```
Super Admin (You)
    ↓
Organizations (Tenants)
    ↓
Schools
    ↓
Students, Staff, Classes, etc.
```

### **Example:**
```
Super Admin: John Admin
    ↓
Organization 1: Greenwood Education Group
    ↓ School 1.1: Greenwood High School
    ↓ School 1.2: Greenwood Elementary
    ↓
Organization 2: Riverside Academy Network
    ↓ School 2.1: Riverside Main Campus
    ↓ School 2.2: Riverside Junior Campus
```

---

## 🔐 User Roles & Access

### **Super Admin** (You)
- ✅ Access to ALL tenants
- ✅ Manage ALL organizations
- ✅ Manage ALL schools
- ✅ View ALL data across system
- ✅ Create new tenants/schools
- ✅ No restrictions

### **Tenant Admin**
- ✅ Access to THEIR tenant only
- ✅ Manage their organization
- ✅ Manage schools in their org
- ❌ Cannot see other tenants

### **School Admin**
- ✅ Access to THEIR school only
- ✅ Manage their school data
- ❌ Cannot see other schools
- ❌ Cannot see other tenants

---

## 🎯 How to Manage Multiple Schools

### **Dashboard Overview**

Your super admin dashboard at http://localhost:3001/dashboard has:

1. **Overview Page** (`/dashboard`)
   - Total statistics across ALL schools
   - Quick access to recent activities
   - System-wide metrics

2. **Organizations Page** (`/dashboard/organizations`)
   - View all tenants/organizations
   - Create new organizations
   - Edit existing organizations
   - Manage subscriptions

3. **Schools Page** (`/dashboard/schools`)
   - View ALL schools across ALL tenants
   - Filter by organization
   - Create new schools
   - Edit school details

4. **Academics Page** (`/dashboard/academics`)
   - Manage academic years
   - Configure classes/sections
   - Set up subjects
   - Filter by school

5. **Finance Page** (`/dashboard/finance`)
   - Set fee structures
   - Manage student fees
   - Track payments
   - Filter by school

---

## 🔧 Managing Multiple Schools - Step by Step

### **Step 1: View All Organizations**

1. Go to: http://localhost:3001/dashboard/organizations
2. You'll see all tenants:
   ```
   | Name                        | Type       | Status  | Schools | Actions |
   |----------------------------|-----------|---------|---------|---------|
   | Greenwood Education Group  | Education | Active  | 2       | Edit    |
   | Riverside Academy Network  | Education | Active  | 3       | Edit    |
   ```

### **Step 2: Create New Organization**

1. Click "Add Organization" button
2. Fill in details:
   - **Name**: e.g., "Sunrise Schools Network"
   - **Type**: Education/Corporate/NGO
   - **Email**: contact@sunrise.com
   - **Phone**: +1234567890
3. Click "Create"
4. New organization is created

### **Step 3: View All Schools**

1. Go to: http://localhost:3001/dashboard/schools
2. You'll see schools from ALL organizations:
   ```
   | School Name            | Organization              | Type      | Students | Actions |
   |------------------------|--------------------------|-----------|----------|---------|
   | Greenwood High         | Greenwood Education      | Secondary | 500      | Edit    |
   | Greenwood Elementary   | Greenwood Education      | Primary   | 300      | Edit    |
   | Riverside Main         | Riverside Academy        | Secondary | 600      | Edit    |
   ```

### **Step 4: Create New School**

1. Click "Add School" button
2. Fill in details:
   - **Select Organization**: Choose from dropdown
   - **School Name**: e.g., "Sunrise High School"
   - **School Type**: Primary/Secondary/Higher
   - **Contact Info**: Email, phone, address
3. Click "Create"
4. New school is added to the selected organization

### **Step 5: Filter by Organization**

1. On Schools page, use search/filter:
   - Search by name
   - Filter by organization
   - Filter by type
2. Only matching schools appear

### **Step 6: Manage School-Specific Data**

For each school, you can manage:
- **Academic Years** (via `/dashboard/academics`)
- **Classes & Sections**
- **Subjects**
- **Fee Structures** (via `/dashboard/finance`)
- **Students** (coming soon)
- **Staff** (coming soon)

---

## 📊 Multi-Tenancy Features

### **Current Features:**

✅ **Organization Management**
- Create multiple organizations
- Each org can have multiple schools
- Independent subscriptions
- Separate billing

✅ **School Management**
- Schools belong to organizations
- Each school has own academic setup
- Independent fee structures
- Separate student/staff databases

✅ **Data Isolation**
- Each tenant's data is separate
- Super admin can view all
- Regular admins see only their data

✅ **Centralized Dashboard**
- One dashboard to manage all
- Filter by organization
- Filter by school
- System-wide reports

### **Advanced Features:**

🔄 **Tenant Switching**
- Super admin can switch context
- View data as specific tenant
- Test tenant-specific features

🔐 **Role-Based Access**
- Super admin: All access
- Tenant admin: Tenant only
- School admin: School only
- Teacher: Class only
- Student: Own data only

📊 **Cross-Tenant Reports**
- Compare schools
- Organization-level reports
- System-wide analytics
- Custom dashboards

---

## 🎯 Common Tasks

### **Task 1: Add a New School to Existing Organization**

```
1. Login as super admin
2. Go to /dashboard/schools
3. Click "Add School"
4. Select organization from dropdown
5. Fill school details
6. Click "Create"
✅ School created and linked to org
```

### **Task 2: Create New Organization with Schools**

```
1. Go to /dashboard/organizations
2. Click "Add Organization"
3. Fill org details → Create
4. Go to /dashboard/schools
5. Click "Add School"
6. Select the new org
7. Fill school details → Create
8. Repeat for more schools
✅ New org with multiple schools
```

### **Task 3: Set Up Academic Year for All Schools**

```
1. Go to /dashboard/academics
2. For each school:
   a. Click "Add Academic Year"
   b. Select school from dropdown
   c. Set year, start/end dates
   d. Click "Create"
3. Repeat for all schools
✅ All schools have academic years
```

### **Task 4: Configure Fee Structure for Schools**

```
1. Go to /dashboard/finance
2. Click "Add Fee Structure"
3. Select school
4. Configure fees
5. Click "Create"
6. Repeat for other schools
✅ Each school has fee structure
```

### **Task 5: View Statistics Across All Schools**

```
1. Go to /dashboard
2. View overview cards:
   - Total Organizations
   - Total Schools
   - Total Students
   - Total Revenue
3. Charts show system-wide data
✅ See entire system at a glance
```

---

## 🔄 Tenant Context Switching (Coming Soon)

For better multi-tenancy management, we'll add:

### **Tenant Selector**
```
Top-right of dashboard:
[All Tenants ▼]  ← Dropdown
  • All Tenants (Super Admin View)
  • Greenwood Education Group
  • Riverside Academy Network
  • Sunrise Schools Network
```

When you select a tenant:
- Dashboard shows only that tenant's data
- Acts like you're a tenant admin
- Useful for testing/troubleshooting
- Click "All Tenants" to return to super admin view

---

## 🏗️ Database Structure

### **How Multi-Tenancy is Implemented:**

```sql
-- Organizations (Tenants)
tenants
  - id (UUID)
  - name
  - type
  - domain
  - settings

-- Schools (Belong to Tenants)
schools
  - id (UUID)
  - tenantId (FK → tenants)
  - name
  - type
  - address

-- All Other Entities Reference School/Tenant
students
  - id
  - schoolId (FK → schools)
  - tenantId (FK → tenants)  ← Data isolation

academic_years
  - id
  - schoolId
  - tenantId

fee_structures
  - id
  - schoolId
  - tenantId
```

**Key Points:**
- Every entity has `tenantId` and/or `schoolId`
- Super admin queries ignore filters
- Regular users get filtered by their tenant/school
- Data isolation enforced at API level

---

## 🎨 Current Dashboard Pages

| Page | URL | Purpose |
|------|-----|---------|
| **Overview** | `/dashboard` | System-wide stats |
| **Organizations** | `/dashboard/organizations` | Manage all tenants |
| **Schools** | `/dashboard/schools` | Manage all schools |
| **Academics** | `/dashboard/academics` | Academic setup |
| **Finance** | `/dashboard/finance` | Fee & payment management |

---

## 📈 Scaling Multi-Tenancy

### **Current Capacity:**
- Unlimited organizations
- Unlimited schools per org
- Unlimited students per school
- PostgreSQL handles millions of records

### **Best Practices:**
1. **Organization = Legal Entity**
   - One org per school district
   - One org per school chain
   - One org per institution

2. **Schools = Physical Locations**
   - Each campus = separate school
   - Each branch = separate school

3. **Subscriptions = Per Organization**
   - Bill at org level
   - Schools share subscription
   - Scale pricing by school count

---

## 🔐 Security & Data Isolation

### **How Data is Isolated:**

```typescript
// Super Admin Query (sees everything)
const schools = await schoolRepository.find();

// Tenant Admin Query (sees only their schools)
const schools = await schoolRepository.find({
  where: { tenantId: user.tenantId }
});

// School Admin Query (sees only their school)
const schools = await schoolRepository.find({
  where: { 
    tenantId: user.tenantId,
    id: user.schoolId 
  }
});
```

**Your super admin bypasses these filters!**

---

## 🎯 Quick Actions

### **View All Schools:**
```
http://localhost:3001/dashboard/schools
```

### **View All Organizations:**
```
http://localhost:3001/dashboard/organizations
```

### **Add New School:**
```
1. /dashboard/schools
2. Click "Add School"
3. Select organization
4. Fill details → Create
```

### **Add New Organization:**
```
1. /dashboard/organizations
2. Click "Add Organization"
3. Fill details → Create
```

---

## 📊 API Endpoints for Multi-Tenancy

### **Organizations (Tenants):**
- `GET /tenancy/tenants` - List all
- `POST /tenancy/tenants` - Create
- `GET /tenancy/tenants/:id` - Get one
- `PATCH /tenancy/tenants/:id` - Update
- `DELETE /tenancy/tenants/:id` - Delete

### **Schools:**
- `GET /tenancy/schools` - List all
- `POST /tenancy/schools` - Create
- `GET /tenancy/schools/:id` - Get one
- `PATCH /tenancy/schools/:id` - Update
- `DELETE /tenancy/schools/:id` - Delete

### **Filter by Tenant:**
```
GET /tenancy/schools?tenantId=<uuid>
```

---

## ✅ Summary

As **super admin**, you can:

✅ Manage **unlimited organizations**  
✅ Manage **unlimited schools**  
✅ View **all data** across system  
✅ Create/edit **any resource**  
✅ No restrictions  

Your dashboard provides:
- Overview of entire system
- Organization management
- School management
- Academic setup
- Finance management

**Access your multi-tenant dashboard:**
http://localhost:3001/dashboard

---

## 🚀 Next Steps

1. **Login as super admin**
2. **Explore /dashboard/organizations**
3. **Explore /dashboard/schools**
4. **Create test organizations**
5. **Add schools to organizations**
6. **Set up academics & finance for each**

**You're ready to manage multiple schools!** 🎉

