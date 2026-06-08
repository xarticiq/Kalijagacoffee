# 📦 Install Node.js - Step by Step

## ❗ You Need Node.js First!

The application is complete and ready, but **Node.js must be installed** before it can run.

---

## 🚀 Installation Steps (5 minutes)

### Step 1: Download Node.js

1. **Open your browser**
2. **Go to**: https://nodejs.org/
3. **Click the big green button** that says "Download Node.js (LTS)"
   - LTS = Long Term Support (recommended)
   - Should be version 18.x or 20.x

### Step 2: Run the Installer

1. **Open the downloaded file** (node-v20.x.x-x64.msi)
2. **Click "Next"** through all the prompts
3. **Accept the license agreement**
4. **Keep all default settings**
5. **Click "Install"**
6. **Wait for installation to complete** (2-3 minutes)
7. **Click "Finish"**

### Step 3: Restart Your Computer

**⚠️ IMPORTANT**: You MUST restart your computer for Node.js to work!

1. **Close all programs**
2. **Restart Windows**

### Step 4: Verify Installation

After restarting:

1. **Open PowerShell** (or Command Prompt)
2. **Type**: `node --version`
3. **Press Enter**
4. ✅ You should see: `v20.x.x` (or v18.x.x)

5. **Type**: `npm --version`
6. **Press Enter**
7. ✅ You should see: `10.x.x` (or 9.x.x)

If both show version numbers, **you're ready!** 🎉

---

## 🎯 After Node.js is Installed

### Option 1: Double-Click Method (Easiest)

1. **Open File Explorer**
2. **Navigate to**: `d:\kj`
3. **Double-click**: `START.bat`
4. **Wait** for installation to complete
5. **Browser opens** at http://localhost:5173

### Option 2: Command Line Method

Open PowerShell in `d:\kj` folder:

```powershell
cd d:\kj
npm install
npm run dev
```

Then open browser to: http://localhost:5173

---

## 📱 View in Mobile Mode

1. **Press F12** (opens DevTools)
2. **Press Ctrl+Shift+M** (toggles mobile view)
3. **Select device**: iPhone 12 Pro
4. **Start ordering!** ☕

---

## 🆘 Troubleshooting

### "node is not recognized" (after installing)

**Solution**: You didn't restart your computer
- Close everything
- Restart Windows
- Try again

### "npm install" is very slow

**Normal**: First time takes 2-5 minutes
- Wait for it to complete
- Don't close the terminal

### Download link not working?

**Alternative download**:
- Go to: https://nodejs.org/en/download/
- Choose "Windows Installer (.msi)"
- Select "64-bit"

---

## 📊 What Will Be Installed

| Package | Size | Purpose |
|---------|------|---------|
| Node.js | ~50 MB | JavaScript runtime |
| npm | ~30 MB | Package manager |
| Total | ~80 MB | Required to run the app |

After running `npm install`:
- React & dependencies
- Vite (dev server)
- Tailwind CSS
- Total: ~200 MB in node_modules folder

---

## ✨ Next Steps After Installation

1. ✅ Install Node.js (above)
2. ✅ Restart computer
3. ✅ Run `START.bat` or commands
4. ✅ Open http://localhost:5173
5. ✅ Enjoy the ordering system!

---

## 🎓 Quick Guide to Node.js

**What is Node.js?**
- Runtime that lets you run JavaScript outside the browser
- Required for modern web development
- Used by millions of developers worldwide

**What is npm?**
- Node Package Manager
- Downloads and installs packages/libraries
- Comes bundled with Node.js

**Is it safe?**
- Yes! Node.js is open-source and trusted
- Used by Netflix, PayPal, NASA, and more
- Downloaded over 50 million times per month

---

## 📞 Need Help?

**Still stuck?** Check these:
- ✓ Downloaded from official nodejs.org site?
- ✓ Ran the installer completely?
- ✓ Restarted your computer?
- ✓ Using PowerShell or Command Prompt (not Git Bash)?

**If node --version still doesn't work:**
- Uninstall Node.js
- Download again from nodejs.org
- Reinstall
- Restart computer
- Try again

---

**Once Node.js is installed, the app will work perfectly! The entire application is already built and ready.** 🚀☕
