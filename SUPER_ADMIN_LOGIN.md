# 🔐 Super Admin Login - All Tenants Access

## 🎯 Super Admin Credentials

### **Your Super Admin Account**

The super admin account is created **during onboarding** (Step 5 - Admin Account).

**Credentials = Whatever you entered in onboarding:**
- **Email**: The email you entered in Step 5
- **Password**: The password you created in Step 5

---

## 📍 How Super Admin Works

### **Key Concept:**
**One Super Admin = Access to ALL Tenants**

Unlike regular users who belong to a specific tenant/school:
- Super admin has **role = `super_admin`**
- Super admin **bypasses tenant restrictions**
- Super admin can see and manage **ALL organizations**
- Super admin can see and manage **ALL schools**
- Super admin can see and manage **ALL data**

---

## 🔑 Default Login (If You Followed Guides)

If you followed the example in the documentation during onboarding:

**Email**: `john.admin@greenwood.com`  
**Password**: `Admin123!`

**But if you used different credentials, use those instead!**

---

## 🚪 How to Login as Super Admin

### **Step 1: Go to Login Page**
```
http://localhost:3001/login
```

### **Step 2: Enter Credentials**
- **Email**: Your onboarding email
- **Password**: Your onboarding password

### **Step 3: Access Dashboard**
After login, you'll be redirected to:
```
http://localhost:3001/dashboard
```

### **Step 4: Verify Super Admin Access**
Check top-right corner:
- You'll see your email
- Role should show: "Super Admin"

---

## 🏢 Access to All Tenants

### **As Super Admin, you can:**

1. **View All Organizations**
   - Dashboard → Organizations
   - See every tenant in the system
   
2. **Switch Between Tenants**
   - Use Tenant Selector at top
   - Select "All Organizations" or specific org
   
3. **Manage Any School**
   - Dashboard → Schools
   - See schools from ALL organizations
   
4. **Access All Data**
   - No restrictions
   - Full CRUD permissions
   - System-wide access

---

## 🔄 How Tenant Access Works

### **Regular Users (Tenant Admin, School Admin):**
```javascript
// They can only see their tenant's data
GET /tenancy/schools?tenantId=their-tenant-id
```

### **Super Admin (You):**
```javascript
// You see ALL data, no filtering
GET /tenancy/schools  // Returns ALL schools from ALL tenants
```

**Your super admin role bypasses all tenant filters!**

---

## 🎯 What the Tenant Selector Does

The **Tenant Selector** (top navigation bar) is for **convenience**, not restriction:

### **"All Organizations" (Default)**
- Shows combined data from ALL tenants
- Statistics include all organizations
- You see everything

### **Select Specific Organization**
- **Filters the view** to show only that org's data
- Helps you focus on one organization
- **You can still access everything**, it just hides others temporarily
- Switch back to "All Organizations" anytime

**Think of it like a filter, not a permission!**

---

## 🔍 How to Find Your Credentials

### **Option 1: Check What You Entered**
Remember what you typed in Step 5 of onboarding:
- Email field
- Password field

### **Option 2: Check Database**
If you have database access:

```bash
# Connect to PostgreSQL
docker exec -it school-suite-postgres psql -U postgres -d school_suite

# Query super admin users
SELECT id, email, role, "firstName", "lastName", "createdAt" 
FROM users 
WHERE role = 'super_admin';
```

**Output will show:**
```
| id   | email                    | role        | firstName | lastName |
|------|--------------------------|-------------|-----------|----------|
| uuid | john.admin@greenwood.com | super_admin | John      | Admin    |
```

### **Option 3: Reset by Re-Onboarding**
If you forgot credentials:
1. Complete onboarding again with **different email**
2. Create new super admin account
3. Now you have a new super admin with known credentials

---

## 🔐 Security Notes

### **Super Admin is Powerful:**
- ✅ Access to ALL tenants
- ✅ Access to ALL schools
- ✅ Access to ALL data
- ✅ Can create/modify/delete anything
- ✅ Bypasses all restrictions

### **Best Practices:**
1. **Keep credentials secure**
   - Don't share super admin password
   - Use strong password (8+ chars, uppercase, lowercase, number)
   
2. **Create tenant admins for delegation**
   - Don't use super admin for day-to-day tasks
   - Create tenant-specific admins for each org
   
3. **Audit super admin actions**
   - All super admin actions should be logged
   - Review access regularly

---

## 🎯 Login Examples

### **Example 1: Super Admin Login**
```
URL: http://localhost:3001/login

Form:
  Email: john.admin@greenwood.com
  Password: Admin123!

Result: ✅ Logged in as Super Admin
Access: ALL tenants, ALL schools
```

### **Example 2: After Login**
```
Dashboard: http://localhost:3001/dashboard

Top Bar Shows:
  [All Organizations ▼]  [🔔]  [👤 john.admin@greenwood.com]
                                    Super Admin

You can see:
  • All Organizations (3)
  • All Schools (7)
  • All Students (2,100)
  • All Revenue ($50,000)
```

### **Example 3: Switching Tenants**
```
1. Click [All Organizations ▼]
2. Select "Greenwood Education Group"
3. Dashboard now shows only Greenwood data
4. Click selector again → "All Organizations" to see all again
```

---

## ❓ Common Questions

### **Q: Can I have multiple super admins?**
**A:** Yes! Complete onboarding multiple times with different emails. Each becomes a super admin.

### **Q: Can I change super admin email/password?**
**A:** Currently, you need to create a new super admin. Password change feature coming soon.

### **Q: What if I forgot my password?**
**A:** Options:
1. Check database (see Option 2 above)
2. Create new super admin via onboarding
3. Database admin can reset password

### **Q: Does super admin belong to a tenant?**
**A:** Technically yes (has tenantId), but it's ignored. Super admin bypasses all tenant checks.

### **Q: Can super admin create other super admins?**
**A:** Currently, only via onboarding. User management feature coming soon.

---

## 📊 Super Admin vs Other Roles

| Feature | Super Admin | Tenant Admin | School Admin | Teacher |
|---------|-------------|--------------|--------------|---------|
| **Access All Tenants** | ✅ Yes | ❌ No | ❌ No | ❌ No |
| **Access All Schools** | ✅ Yes | ✅ Their org only | ❌ No | ❌ No |
| **Tenant Selector** | ✅ Yes (filter) | ❌ No | ❌ No | ❌ No |
| **Create Organizations** | ✅ Yes | ❌ No | ❌ No | ❌ No |
| **Create Schools** | ✅ Any org | ✅ Their org | ❌ No | ❌ No |
| **Manage Academics** | ✅ All schools | ✅ Their schools | ✅ Their school | ❌ No |
| **Manage Finance** | ✅ All schools | ✅ Their schools | ✅ Their school | ❌ No |
| **View Reports** | ✅ System-wide | ✅ Org-level | ✅ School-level | ✅ Class-level |

---

## ✅ Quick Reference

### **Login URL:**
```
http://localhost:3001/login
```

### **Credentials:**
```
Email: [What you entered in onboarding Step 5]
Password: [What you entered in onboarding Step 5]
```

### **Default Example:**
```
Email: john.admin@greenwood.com
Password: Admin123!
```

### **After Login:**
```
Dashboard: http://localhost:3001/dashboard
Role: Super Admin
Access: ALL tenants, ALL schools, ALL data
Tenant Selector: Use to filter or view all
```

---

## 🚀 Getting Started

### **First Time:**
1. Complete onboarding: http://localhost:3001
2. Step 5: Create admin account (this is your super admin!)
3. Credentials = what you enter there
4. After completion, you're logged in as super admin

### **Returning:**
1. Go to: http://localhost:3001/login
2. Enter your onboarding credentials
3. Access dashboard as super admin
4. Manage all tenants!

---

## 🎉 Summary

**Your Super Admin Login:**
- Email: What you entered in onboarding Step 5
- Password: What you entered in onboarding Step 5
- Role: `super_admin`
- Access: ALL tenants, ALL schools, ALL data
- Restrictions: None (full system access)

**The super admin is YOU, with the credentials YOU created during onboarding!**

**Login now:** http://localhost:3001/login 🚀











