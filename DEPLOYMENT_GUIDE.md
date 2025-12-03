# 🚀 PicknEat University Deployment Guide

## 📋 Prerequisites
- Node.js installed
- MySQL database running
- Connected to university WiFi

---

## 🌐 Network Setup for University Deployment

### Step 1: Find Your Computer's IP Address

**Windows:**
```powershell
ipconfig
```
Look for "IPv4 Address" under your WiFi adapter (e.g., `192.168.1.100`)

**Mac/Linux:**
```bash
ifconfig
# or
ip addr show
```

---

### Step 2: Update Frontend Configuration

1. **Copy the example environment file:**
   ```powershell
   cd frontend
   copy .env.example .env
   ```

2. **Edit `frontend/.env`:**
   ```env
   # Replace 192.168.1.100 with YOUR actual IP address
   VITE_API_URL=http://192.168.1.100:4000/api
   ```

---

### Step 3: Update Vite Configuration

**File: `frontend/vite.config.ts`**

Make sure it has:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Accept connections from any IP
    port: 5173,
  }
})
```

---

### Step 4: Update Backend CORS

**File: `server/src/app.ts`**

Update CORS to accept requests from your IP:
```typescript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://YOUR_IP_ADDRESS:5173', // Add your IP
  ],
  credentials: true,
}));
```

Or for easier testing (less secure):
```typescript
app.use(cors({
  origin: '*', // Allow all origins
}));
```

---

### Step 5: Ensure Database is Running

Make sure MySQL is running and accessible:
```powershell
# Check if MySQL is running
Get-Service MySQL*
```

---

## 🚀 Running the Application

### Terminal 1 - Start Backend Server
```powershell
cd server
npm install  # First time only
npm run dev
```

Backend will run on: `http://YOUR_IP:4000`

### Terminal 2 - Start Frontend
```powershell
cd frontend
npm install  # First time only
npm run dev
```

Frontend will run on: `http://YOUR_IP:5173`

---

## 📱 Accessing from Other Devices

Once both servers are running:

1. **From your computer:**
   - Open browser
   - Go to: `http://localhost:5173`

2. **From other devices on university WiFi:**
   - Open browser
   - Go to: `http://YOUR_IP_ADDRESS:5173`
   - Example: `http://192.168.1.100:5173`

---

## 🔥 Firewall Configuration (Windows)

If other devices can't connect, you may need to allow the ports through Windows Firewall:

```powershell
# Allow Vite (Frontend) port
netsh advfirewall firewall add rule name="Vite Dev Server" dir=in action=allow protocol=TCP localport=5173

# Allow Express (Backend) port
netsh advfirewall firewall add rule name="Express API Server" dir=in action=allow protocol=TCP localport=4000
```

---

## 🧪 Testing the Setup

### Test 1: Check if servers are running
1. Backend: Open `http://YOUR_IP:4000` in browser
2. Frontend: Open `http://YOUR_IP:5173` in browser

### Test 2: Check from another device
1. Connect another phone/laptop to same WiFi
2. Open `http://YOUR_IP:5173`
3. Try to register/login

---

## 🐛 Troubleshooting

### Problem: Can't access from other devices
**Solution:**
1. Check firewall settings
2. Verify both devices are on same WiFi network
3. Make sure servers are running
4. Try disabling Windows Firewall temporarily to test

### Problem: API requests failing
**Solution:**
1. Check `frontend/.env` has correct IP
2. Check CORS settings in `server/src/app.ts`
3. Check browser console for errors

### Problem: Database connection error
**Solution:**
1. Make sure MySQL is running
2. Check `server/.env` has correct database credentials
3. Run migrations: `cd server && npx prisma migrate dev`

---

## 📊 Quick Reference

| Component | Port | Local URL | Network URL |
|-----------|------|-----------|-------------|
| Frontend | 5173 | http://localhost:5173 | http://YOUR_IP:5173 |
| Backend | 4000 | http://localhost:4000 | http://YOUR_IP:4000 |
| MySQL | 3306 | localhost:3306 | localhost:3306 |

---

## ✅ Checklist Before Deployment

- [ ] Found your computer's IP address
- [ ] Updated `frontend/.env` with your IP
- [ ] Updated `frontend/vite.config.ts` with `host: '0.0.0.0'`
- [ ] Updated `server/src/app.ts` CORS settings
- [ ] MySQL database is running
- [ ] Firewall allows ports 5173 and 4000
- [ ] Both servers start without errors
- [ ] Can access from your computer
- [ ] Can access from another device on same network

---

## 🎓 University Network Notes

- **Static IP**: If your university assigns static IPs, you only need to configure once
- **Dynamic IP**: If IP changes frequently, you'll need to update `.env` each time
- **Port Restrictions**: Some universities block certain ports. If 5173/4000 are blocked, you may need to use different ports (80, 8080, etc.)
- **Network Isolation**: Some university networks isolate devices. Contact IT if devices can't see each other.

---

## 📞 Need Help?

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all steps were completed
3. Check browser console for errors
4. Check server terminal for errors
5. Contact university IT if network issues persist

---

**Good luck with your deployment! 🚀**

