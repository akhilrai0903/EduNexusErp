# 🚀 School Suite - Quick Start Guide

## ✅ Your Application is Ready!

---

## 📍 Application URLs

- **Frontend (Onboarding)**: http://localhost:3001
- **Backend (API)**: http://localhost:3000

---

## 🎯 Fixed Issues

✅ **Input text color** - Changed to black  
✅ **Onboarding submission** - Now creates admin first, then tenant/school  
✅ **CORS enabled** - Frontend can call backend  
✅ **Console logging** - See progress in DevTools  
✅ **Better error messages** - Clear feedback  

---

## 🚀 How to Complete Onboarding

### 1. Check Services Are Running

Look for **2 PowerShell windows**:
- One showing backend logs (port 3000)
- One showing frontend logs (port 3001)

If not visible, run:
```bash
# In terminal 1:
cd backend
npm run start:dev

# In terminal 2:
cd frontend
npm run dev
```

### 2. Open Your Browser
Visit: **http://localhost:3001**

### 3. Open DevTools
Press **F12** → Go to **Console** tab

### 4. Complete the Form

Use these sample values:

**Step 2 - Organization:**
```
Name: Greenwood Education Network
Subdomain: greenwood-[random-number]  ← Make this unique!
Domain: greenwood.com
Email: admin@greenwood.com
Phone: +1234567890
```

**Step 3 - School:**
```
School Name: Greenwood Elementary
Short Name: GES
Motto: Excellence in Education
Address: 123 Oak Avenue
City: Springfield
State: NY
Country: USA
Postal: 12345
Principal: Dr. Sarah Johnson
Principal Email: sarah@greenwood.com
Phone: +1234567891
Email: info@greenwood.com
```

**Step 4 - Subscription:**
- Select **Standard** (recommended)

**Step 5 - Admin Account:**
```
First Name: John
Last Name: Admin
Phone: +1234567892
Email: john.admin@greenwood.com  ← Make this unique!
Password: Admin123!
Confirm: Admin123!
```

### 5. Click "Complete Setup"

Watch the console - you should see:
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
🎉 Onboarding complete!
```

### 6. Success!
You'll see the success screen with:
- ✅ Organization created
- ✅ School set up
- ✅ Admin account created
- ✅ 30-day trial activated

---

## 🐛 If You Get Errors

### "Subdomain already exists"
**Solution**: Use a different subdomain (add a number: `greenwood-123`)

### "Email already exists"  
**Solution**: Use a different email address

### CORS errors
**Solution**: Both servers must be running. Check the 2 PowerShell windows.

### Can't connect to backend
**Solution**:
```bash
# Verify backend is running
curl http://localhost:3000

# If not, restart:
cd backend
npm run start:dev
```

---

## 💡 Pro Tips

- **Use unique values** for subdomain and email each time you test
- **Keep DevTools open** to see what's happening
- **Check both terminals** for error messages
- **Use Chrome or Edge** for best compatibility

---

## 📚 Documentation

- `README.md` - Main project guide
- `FRONTEND_BACKEND_SETUP.md` - Detailed setup
- `ONBOARDING_TROUBLESHOOTING.md` - Troubleshooting guide
- `PROJECT_COMPLETE_SUMMARY.md` - Complete overview

---

## 🎉 After Successful Onboarding

You'll have:
- ✅ Organization in database
- ✅ School record created
- ✅ 30-day trial subscription active
- ✅ Admin account ready to use
- ✅ JWT token saved
- ✅ Ready for dashboard!

---

**🚀 Ready to onboard your school!**

**Open: http://localhost:3001**











