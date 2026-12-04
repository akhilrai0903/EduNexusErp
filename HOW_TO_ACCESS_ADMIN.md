# 🔐 How to Access Super Admin Account

## 📍 Login URL

**Admin Login**: http://localhost:3001/login

---

## 🎯 Two Ways to Access

### **Method 1: After Onboarding** (First Time)

1. Complete the onboarding at http://localhost:3001
2. On **Step 5** (Admin Account), you'll create your credentials:
   - Email: (e.g., `admin@myschool.com`)
   - Password: (e.g., `Admin123!`)
3. Click "Complete Setup"
4. You'll be **automatically logged in** as `super_admin`
5. Click "Go to Dashboard"

### **Method 2: Login Page** (Returning Users)

1. Visit: http://localhost:3001/login
2. Enter the credentials you created during onboarding:
   - **Email**: The email you used in Step 5
   - **Password**: The password you created
3. Click "Login"
4. You'll be redirected to the dashboard

---

## 🔑 Default Credentials

If you followed the quick start guide examples:

**Email**: `john.admin@greenwood.com`  
**Password**: `Admin123!`

(Or whatever you entered in Step 5 of onboarding)

---

## 🛠️ What Super Admin Can Do

### Full Access to:
- ✅ Create/manage organizations (tenants)
- ✅ Create/manage schools
- ✅ Create/manage subscriptions
- ✅ Manage academic years
- ✅ Manage classes and subjects
- ✅ Configure fee structures
- ✅ View all payments
- ✅ Access all reports
- ✅ Manage users

### Dashboard Pages:
- `/dashboard` - Overview with statistics
- `/dashboard/organizations` - Manage all organizations
- `/dashboard/schools` - Manage all schools
- `/dashboard/academics` - Academic years & classes
- `/dashboard/finance` - Fee structures & payments
- `/dashboard/students` - Student management (coming soon)
- `/dashboard/staff` - Staff management (coming soon)
- `/dashboard/reports` - Reports (coming soon)
- `/dashboard/settings` - Settings (coming soon)

---

## 🔐 Security Features

### Authentication
- ✅ JWT token-based authentication
- ✅ Token stored in localStorage
- ✅ Auto-logout on unauthorized (401)
- ✅ Secure password requirements
- ✅ Role-based access control

### Password Requirements
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number

Example valid passwords:
- `Admin123!`
- `SuperAdmin2024`
- `MySchool@123`

---

## 🔄 Testing Login

### Quick Test:

1. **Open a new incognito/private browser window**
2. Go to: http://localhost:3001/login
3. Enter your credentials
4. You should be logged in and redirected to dashboard

### Check if Logged In:
Open browser console and type:
```javascript
localStorage.getItem('token')
```

If you see a long string (JWT token), you're logged in ✅

---

## 🆘 Troubleshooting

### Issue: "Invalid credentials"
**Causes:**
- Wrong email or password
- User doesn't exist

**Solutions:**
1. Double-check your email and password
2. If you forgot, complete onboarding again with new email
3. Check backend logs for details

### Issue: "Cannot connect to server"
**Cause**: Backend not running

**Solution**:
```bash
cd backend
npm run start:dev
```

### Issue: Redirected to login after accessing dashboard
**Cause**: Not logged in or token expired

**Solution**:
1. Go to http://localhost:3001/login
2. Login with your credentials
3. Or complete onboarding again

### Issue: I forgot my credentials
**Solution**:
Option 1: Check backend database
```bash
docker exec school-suite-postgres psql -U postgres -d school_suite -c "SELECT email, role FROM users WHERE role='super_admin';"
```

Option 2: Create new super admin
- Complete onboarding with different email
- You'll get super_admin access

---

## 💡 Pro Tips

### 1. Save Your Credentials
Write down the email and password you create during onboarding!

### 2. Use Browser Password Manager
Modern browsers can save your credentials automatically.

### 3. Multiple Super Admins
You can create multiple super admin accounts by:
1. Going through onboarding multiple times
2. Using different email addresses each time
3. Each gets full super_admin access

### 4. Check Your Access
After login, check localStorage:
```javascript
// In browser console
const user = JSON.parse(localStorage.getItem('user'));
console.log('Role:', user.role); // Should be "super_admin"
```

---

## 📊 Current Super Admin Accounts

To see all super admin accounts in the database:

```bash
# In terminal
docker exec school-suite-postgres psql -U postgres -d school_suite -c "SELECT id, email, role, \"isActive\", \"createdAt\" FROM users WHERE role='super_admin';"
```

---

## 🔐 Login Flow

```
User visits /login
     ↓
Enters email & password
     ↓
Click "Login"
     ↓
POST /auth/login
     ↓
Receives JWT token
     ↓
Token saved to localStorage
     ↓
User object saved
     ↓
Redirect to /dashboard
     ↓
Dashboard loads with auth token
     ↓
All API calls use token
```

---

## 🎯 Quick Access Summary

| Action | URL | Credentials |
|--------|-----|-------------|
| **Login** | http://localhost:3001/login | Your onboarding email/password |
| **New Setup** | http://localhost:3001 | Complete onboarding |
| **Dashboard** | http://localhost:3001/dashboard | After login |

---

## 📝 Example Credentials

If you used the sample data from guides:

**Email**: `john.admin@greenwood.com`  
**Password**: `Admin123!`

Or check what you entered in Step 5 of the onboarding process.

---

## ✅ To Access Super Admin Now:

**Option 1: If you completed onboarding**
1. Go to: http://localhost:3001/login
2. Enter the email/password from Step 5
3. Click Login

**Option 2: If you haven't onboarded yet**
1. Go to: http://localhost:3001
2. Complete all onboarding steps
3. You'll auto-login as super_admin
4. Access dashboard immediately

---

**🚀 Login page is ready at: http://localhost:3001/login**




