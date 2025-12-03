# 🌐 University Network Setup - Quick Guide

## ✅ Configuration Complete!

Your frontend and backend are now configured to run on the university network.

**Your IP Address:** `10.133.150.227`

---

## 🚀 How to Run

### Step 1: Start the Backend Server
```powershell
cd server
npm run dev
```

You should see:
```
PICKnEAT backend running on http://0.0.0.0:4000
Accessible on network at: http://10.133.150.227:4000
```

### Step 2: Start the Frontend Server
```powershell
cd frontend
npm run dev
```

You should see:
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: http://10.133.150.227:5173/
```

---

## 📱 Access the App

### From Your Laptop:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:4000

### From Your Friend's Laptop (Same University WiFi):
- **Frontend:** http://10.133.150.227:5173
- **Backend API:** http://10.133.150.227:4000

The frontend will automatically detect the correct API URL based on how it's accessed!

---

## 🔥 Firewall Configuration (If Needed)

If your friend can't access the app, you may need to allow the ports through Windows Firewall.

Run PowerShell **as Administrator**:

```powershell
netsh advfirewall firewall add rule name="PicknEat Frontend" dir=in action=allow protocol=TCP localport=5173
netsh advfirewall firewall add rule name="PicknEat Backend" dir=in action=allow protocol=TCP localport=4000
```

---

## ✅ What's Configured

1. **Backend Server** (`server/src/server.ts`):
   - Listens on `0.0.0.0:4000` (all network interfaces)
   - Accessible via `http://10.133.150.227:4000`

2. **Frontend Server** (`frontend/vite.config.ts`):
   - Listens on `0.0.0.0:5173` (all network interfaces)
   - Accessible via `http://10.133.150.227:5173`

3. **API Client** (`frontend/src/api/apiClient.ts`):
   - Auto-detects the correct API URL
   - Works on localhost and network automatically

---

## 🐛 Troubleshooting

### Problem: Friend can't access the app

1. **Check if servers are running:**
   - Backend should show: `PICKnEAT backend running on http://0.0.0.0:4000`
   - Frontend should show: `Network: http://10.133.150.227:5173/`

2. **Check Windows Firewall:**
   - Run the firewall commands above (as Administrator)

3. **Verify IP Address:**
   ```powershell
   ipconfig
   ```
   - Make sure your IP is still `10.133.150.227`
   - If it changed, update the access URLs accordingly

4. **Check CORS:**
   - Backend CORS is configured to allow all origins (`origin: '*'`)
   - This should work for university network access

### Problem: API requests failing

- Check browser console (F12) for errors
- Verify the API URL being used matches your access method
- Make sure backend is running on port 4000

---

## 📝 Notes

- The IP address `10.133.150.227` is your current university WiFi IP
- If your IP changes, just update the access URLs (the servers will still work)
- Both servers listen on all interfaces (`0.0.0.0`), so they'll work regardless of IP changes
- The frontend automatically detects the correct API URL - no manual configuration needed!

---

**Ready to go! Just start both servers and access from any device on the university WiFi!** 🎉

