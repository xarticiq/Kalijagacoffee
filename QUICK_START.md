# Quick Start Guide - Windows

## ⚡ EASIEST METHOD - Double-Click to Start

1. **First time only**: Make sure Node.js is installed
   - Download from: https://nodejs.org/
   - Install and restart your computer

2. **Double-click `START.bat`** in the `d:\kj` folder
   - This will automatically install dependencies and start the server
   - Wait for the installation to complete
   - The app will open at http://localhost:5173

---

## 🔧 ALTERNATIVE METHODS

### Method 1: Using PowerShell (Run commands separately)

```powershell
cd d:\kj
npm install
npm run dev
```

### Method 2: Using Command Prompt (cmd)

```cmd
cd d:\kj
npm install && npm run dev
```

### Method 3: Using the batch file from terminal

```cmd
cd d:\kj
START.bat
```

---

## 🌐 After Starting

1. Open your browser and go to: **http://localhost:5173**
2. Press **F12** to open DevTools
3. Press **Ctrl+Shift+M** to toggle mobile view
4. Select a mobile device (iPhone 12 Pro recommended)
5. Start ordering! ☕

---

## 🛠️ If npm is not recognized

This means Node.js is not installed or not in your PATH:

1. Download Node.js LTS from: https://nodejs.org/
2. Run the installer
3. **Restart your computer** (important!)
4. Open a NEW terminal
5. Verify installation:
   ```
   node --version
   npm --version
   ```
6. If both show version numbers, you're ready!
7. Run `START.bat` again

---

## 🎯 Test Flow

1. **Splash Screen** → Auto-navigates to start
2. **Order Start** → Click "Order Now"
3. **Menu** → Search, filter, add items
4. **Product Detail** → Select add-ons
5. **Cart** → Review and adjust
6. **Payment** → See QR code with timer
7. **Order Status** → Track progress

---

## 🆘 Need Help?

**Error: "npm is not recognized"**
→ Install Node.js and restart your computer

**Error: "Port already in use"**
→ Close other apps using port 5173

**Nothing happens when clicking START.bat**
→ Right-click → "Run as administrator"

---

**For detailed instructions, see SETUP_GUIDE.md**
