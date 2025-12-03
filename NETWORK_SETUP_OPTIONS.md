# 🌐 Network Setup Options for PicknEat

## ❌ **What DOESN'T Work:**

You **CANNOT** do this in `.env`:
```env
VITE_API_URL=http://localhost:4000/api
VITE_API_URL=http://192.168.1.100:4000/api  ❌ This overwrites the first one!
```

Only the **last value** will be used.

---

## ✅ **What DOES Work - 3 Solutions:**

---

## 🎯 **SOLUTION 1: AUTO-DETECTION (EASIEST!)** ⭐ RECOMMENDED

### **How it works:**
The app automatically detects the correct API URL based on how you access it!

### **Setup:**
**NO `.env` file needed!** Just delete `frontend/.env` if it exists.

### **Usage:**
```powershell
# Start servers
cd server && npm run dev
cd frontend && npm run dev
```

### **Access:**
- **From your computer**: 
  - Go to `http://localhost:5173`
  - API automatically uses `http://localhost:4000/api` ✅

- **From other devices**:
  - Go to `http://192.168.1.100:5173`
  - API automatically uses `http://192.168.1.100:4000/api` ✅

### **Benefits:**
- ✅ No configuration needed
- ✅ Works on localhost AND network
- ✅ No need to change anything when IP changes
- ✅ Just run and go!

---

## 🎯 **SOLUTION 2: SEPARATE .env FILES**

### **Setup:**
Create TWO different `.env` files:

**`frontend/.env.development`** (for localhost):
```env
VITE_API_URL=http://localhost:4000/api
```

**`frontend/.env.production`** (for university):
```env
VITE_API_URL=http://192.168.1.100:4000/api
```

### **Usage:**

**For localhost:**
```powershell
npm run dev
```
Uses `.env.development` automatically

**For university network:**
```powershell
npm run build
npm run preview
```
Uses `.env.production` automatically

### **Benefits:**
- ✅ Clear separation of environments
- ✅ Standard Vite practice
- ❌ Need to rebuild for production

---

## 🎯 **SOLUTION 3: MANUAL SWITCHING**

### **Setup:**
Create ONE `.env` file and manually edit it when needed.

**`frontend/.env`** (for localhost):
```env
VITE_API_URL=http://localhost:4000/api
```

**When at university, edit to:**
```env
VITE_API_URL=http://192.168.1.100:4000/api
```

### **Usage:**
```powershell
# After changing .env, restart dev server
npm run dev
```

### **Benefits:**
- ✅ Simple and straightforward
- ❌ Need to manually edit each time
- ❌ Easy to forget to change back

---

## 📊 **COMPARISON:**

| Solution | Ease of Use | Auto-Switch | Best For |
|----------|-------------|-------------|----------|
| **Auto-Detection** | ⭐⭐⭐⭐⭐ | ✅ Yes | Everyone! |
| **Separate Files** | ⭐⭐⭐ | ✅ Yes | Production builds |
| **Manual Switch** | ⭐⭐ | ❌ No | Simple testing |

---

## 🎯 **RECOMMENDED SETUP:**

### **Use Solution 1 (Auto-Detection)**

**Step 1:** Delete `frontend/.env` if it exists
```powershell
del frontend\.env
```

**Step 2:** Start servers
```powershell
# Terminal 1
cd server
npm run dev

# Terminal 2
cd frontend
npm run dev
```

**Step 3:** Access from anywhere!
- Your computer: `http://localhost:5173` ✅
- Friend's phone: `http://YOUR_IP:5173` ✅
- Teacher's tablet: `http://YOUR_IP:5173` ✅

**That's it!** No configuration needed! 🎉

---

## 🔧 **HOW AUTO-DETECTION WORKS:**

The code in `frontend/src/api/apiClient.ts` does this:

```typescript
// Check how you're accessing the app
const hostname = window.location.hostname;

if (hostname === 'localhost') {
  // Use localhost API
  return 'http://localhost:4000/api';
} else {
  // Use same IP as frontend
  return `http://${hostname}:4000/api`;
}
```

**Example:**
- Access via `http://localhost:5173` → API: `http://localhost:4000/api`
- Access via `http://192.168.1.100:5173` → API: `http://192.168.1.100:4000/api`
- Access via `http://192.168.1.50:5173` → API: `http://192.168.1.50:4000/api`

---

## 🐛 **TROUBLESHOOTING:**

### **Problem: API requests failing**

**Check 1:** Is backend running?
```powershell
# Should see "Server running on port 4000"
cd server
npm run dev
```

**Check 2:** Check browser console
- Press F12
- Look for API URL being used
- Should match your access method

**Check 3:** Check CORS
- `server/src/app.ts` should have `origin: '*'`

### **Problem: Want to force specific URL**

Create `frontend/.env`:
```env
VITE_API_URL=http://YOUR_SPECIFIC_URL:4000/api
```

This overrides auto-detection.

---

## ✅ **SUMMARY:**

### **What You Asked:**
> Can I have multiple VITE_API_URL in .env?

**Answer:** No, but you don't need to! ✨

### **Best Solution:**
Use **AUTO-DETECTION** (already implemented):
- ✅ No `.env` file needed
- ✅ Works everywhere automatically
- ✅ No manual switching
- ✅ Just run and access!

### **Quick Start:**
```powershell
# 1. Delete .env if exists
del frontend\.env

# 2. Start servers
cd server && npm run dev
cd frontend && npm run dev

# 3. Access from anywhere!
# Localhost: http://localhost:5173
# Network: http://YOUR_IP:5173
```

**That's it! The app handles everything automatically!** 🚀

