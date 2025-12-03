# ⚡ Quick Setup for University Network

## 🎯 Simple 3-Step Setup

### Step 1: Find Your IP Address
```powershell
ipconfig
```
Look for "IPv4 Address" (e.g., `192.168.1.100`)

### Step 2: Update Frontend Environment
Create `frontend/.env` file:
```env
VITE_API_URL=http://YOUR_IP_ADDRESS:4000/api
```
Replace `YOUR_IP_ADDRESS` with your actual IP from Step 1.

### Step 3: Run the Servers
**Terminal 1 - Backend:**
```powershell
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

---

## ✅ That's It!

**Access from any device on university WiFi:**
- Open browser
- Go to: `http://YOUR_IP_ADDRESS:5173`

---

## 🔥 If Firewall Blocks Access

Run as Administrator:
```powershell
netsh advfirewall firewall add rule name="PicknEat Frontend" dir=in action=allow protocol=TCP localport=5173
netsh advfirewall firewall add rule name="PicknEat Backend" dir=in action=allow protocol=TCP localport=4000
```

---

## 📱 Example

If your IP is `192.168.1.100`:
- **Frontend .env**: `VITE_API_URL=http://192.168.1.100:4000/api`
- **Access URL**: `http://192.168.1.100:5173`

---

**See `DEPLOYMENT_GUIDE.md` for detailed instructions!**

