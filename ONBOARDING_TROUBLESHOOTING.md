# Onboarding Troubleshooting Guide

## ✅ Issue Fixed: Onboarding Not Submitting

### What Was Wrong
The API calls were being made in the wrong order:
- ❌ **Old**: Create tenant → Create school → Register admin
- ✅ **New**: Register admin → Get token → Create tenant → Create school

### What Changed
1. **Admin user created FIRST** as `super_admin`
2. **Token saved** before making authenticated calls
3. **All tenant/school/subscription calls** use the token
4. **Better error messages** with details

---

## 🧪 How to Test

### 1. Open Browser DevTools
- Press `F12` in your browser
- Go to **Console** tab
- Keep it open while testing

### 2. Complete Onboarding
Go to http://localhost:3001 and fill in:

**Step 2 - Organization:**
- Name: `My School Network`
- Subdomain: `myschool` (lowercase, no spaces)
- Domain: `myschool.com`
- Email: `admin@myschool.com`
- Phone: `+1234567890`

**Step 3 - School:**
- School Name: `My Elementary School`
- Short Name: `MES`
- Motto: `Excellence in Education`
- Address: `123 Main St`
- City: `Springfield`
- State: `CA`
- Country: `USA`
- Postal: `12345`
- Principal: `Dr. Jane Smith`
- Principal Email: `jane@myschool.com`
- Phone: `+1234567891`
- Email: `info@myschool.com`

**Step 4 - Subscription:**
- Select any plan (Standard recommended)

**Step 5 - Admin:**
- First Name: `John`
- Last Name: `Admin`
- Phone: `+1234567892`
- Email: `john@myschool.com`
- Password: `Admin123!` (must have uppercase, lowercase, number)
- Confirm Password: `Admin123!`

### 3. Watch Console Output
You should see:
```
🚀 Starting onboarding process...
📝 Step 1: Creating super admin user...
✅ Super admin created and authenticated
🏢 Step 2: Creating tenant organization...
✅ Tenant created: [UUID]
🏫 Step 3: Creating school...
✅ School created: [UUID]
💳 Step 4: Creating subscription...
✅ Subscription created
🎉 Onboarding complete! Redirecting to success page...
```

---

## 🐛 Common Issues & Solutions

### Issue 1: "Subdomain already exists"
**Cause**: You've already used this subdomain

**Solution**: Use a different subdomain (e.g., `myschool-2`, `test-school`, etc.)

### Issue 2: "Email already exists"
**Cause**: Admin email is already registered

**Solution**: Use a different email address

### Issue 3: Network errors
**Cause**: Backend not running or CORS issues

**Solution**:
```bash
# Check backend is running
curl http://localhost:3000

# If not, restart:
cd backend
npm run start:dev
```

### Issue 4: "Unauthorized" errors
**Cause**: Token not being sent properly

**Solution**:
- Check browser console for errors
- Verify `localStorage` has token after Step 1
- Try refreshing the page and starting over

### Issue 5: Form validation errors
**Cause**: Required fields missing or invalid format

**Solution**:
- **Subdomain**: Only lowercase letters, numbers, hyphens
- **Email**: Must be valid email format
- **Password**: Min 8 chars, uppercase, lowercase, number
- Fill all required fields marked with *

---

## 🔍 Debug Checklist

### Before Submitting Step 5:

- [ ] Backend running on port 3000
- [ ] Frontend running on port 3001
- [ ] PostgreSQL running (Docker)
- [ ] Browser console open (F12)
- [ ] All form fields filled correctly
- [ ] Unique subdomain chosen
- [ ] Unique email address
- [ ] Password meets requirements

### If Still Failing:

1. **Check Backend Logs**
   - Look at terminal running backend
   - Should see POST requests
   - Check for error messages

2. **Check Browser Console**
   - Look for console.log messages
   - Check Network tab for failed requests
   - Look at request/response details

3. **Check Database**
   ```bash
   docker exec school-suite-postgres psql -U postgres -d school_suite -c "SELECT email FROM users;"
   ```

---

## 📊 Expected API Sequence

When you click "Complete Setup":

```
1. POST /auth/register
   Body: { email, password, role: "super_admin", ... }
   Response: { accessToken, user }
   
2. POST /tenancy/tenants
   Headers: { Authorization: "Bearer [token]" }
   Body: { name, subdomain, domain, ... }
   Response: { id: [tenantId], ... }
   
3. POST /tenancy/schools
   Headers: { Authorization: "Bearer [token]" }
   Body: { tenantId, name, address, ... }
   Response: { id: [schoolId], ... }
   
4. POST /tenancy/subscriptions
   Headers: { Authorization: "Bearer [token]" }
   Body: { tenantId, plan, startDate, endDate, ... }
   Response: { id: [subscriptionId], ... }
```

All should return **201 Created** ✅

---

## 🆘 Still Having Issues?

### Get More Details:

1. **Enable Backend SQL Logging**
   - Backend terminal will show all database queries
   - Check for SQL errors

2. **Check Network Tab**
   - Browser DevTools → Network
   - Filter by XHR/Fetch
   - Click on failed requests
   - View Response tab for error details

3. **Common Error Responses**:
   - `400 Bad Request` → Validation failed
   - `401 Unauthorized` → Auth token missing/invalid
   - `409 Conflict` → Duplicate subdomain/email
   - `500 Internal Server Error` → Backend error (check logs)

---

## ✅ Success Indicators

### You know it worked when:
- ✅ Loading spinner shows "Setting Up..."
- ✅ Console shows all 4 steps completing
- ✅ No errors in console
- ✅ Backend logs show POST requests with 201 status
- ✅ Success screen appears (Step 6)
- ✅ "Go to Dashboard" button appears

---

## 💡 Tips

- Use **unique subdomains** for each test
- Use **unique emails** for each test
- Check **browser console** first for errors
- Check **backend terminal** if API calls fail
- **Refresh page** if things seem stuck
- **Clear localStorage** to start fresh:
  ```javascript
  localStorage.clear()
  ```

---

## 🎉 After Successful Onboarding

You'll see:
- ✅ Welcome message with setup details
- ✅ Next steps guide
- ✅ "Go to Dashboard" button
- ✅ Your admin account is logged in
- ✅ Data is in the database

**Ready to build your school!** 🚀











