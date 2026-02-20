# 🪟 Windows Setup Guide - EliteFit Gym Landing Page

## ⚠️ PowerShell Execution Policy Issue

You're seeing this error because Windows blocks PowerShell scripts by default.

## ✅ Solution - 3 Easy Options

### Option 1: Use the Batch File (Easiest)
Double-click this file:
```
RUN_PROJECT.bat
```

This will:
1. Install all dependencies
2. Start the development server
3. Open your landing page

---

### Option 2: Use Command Prompt (CMD)
1. Press `Win + R`
2. Type `cmd` and press Enter
3. Navigate to your project folder:
   ```
   cd "C:\Users\NAKUL PATIL\Downloads\langin gympg"
   ```
4. Run these commands:
   ```
   npm install
   npm run dev
   ```

---

### Option 3: Fix PowerShell (Advanced)
1. Open PowerShell as Administrator
2. Run this command:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Type `Y` and press Enter
4. Close PowerShell
5. Open a new PowerShell window in your project folder
6. Run:
   ```
   npm install
   npm run dev
   ```

---

## 🚀 After Setup

Once the server starts, you'll see:
```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open your browser and go to: **http://localhost:5173**

---

## 🎯 Quick Commands

### Install Dependencies
```cmd
npm install
```

### Start Development Server
```cmd
npm run dev
```

### Build for Production
```cmd
npm run build
```

### Stop the Server
Press `Ctrl + C` in the terminal

---

## 🔧 Troubleshooting

### Issue: "npm is not recognized"
**Solution:** Install Node.js from https://nodejs.org

### Issue: Port 5173 already in use
**Solution:** 
```cmd
npm run dev -- --port 3000
```

### Issue: Dependencies fail to install
**Solution:**
```cmd
del package-lock.json
rmdir /s /q node_modules
npm install
```

---

## 📱 View Your Landing Page

Once running, open: **http://localhost:5173**

You should see:
- ✅ Full-screen hero section
- ✅ Smooth animations
- ✅ All 8 sections
- ✅ Premium design

---

## 🎉 You're Ready!

Your gym landing page is now running locally!

**Next Steps:**
1. Customize the content
2. Replace images
3. Update pricing
4. Deploy to production

---

Need help? Check the other documentation files!
