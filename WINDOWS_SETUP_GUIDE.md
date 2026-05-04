# 🪟 Windows Setup Guide - Candymouz Website
## Easy Step-by-Step Instructions for Beginners

---

## 📋 Table of Contents
1. [Prerequisites - What You Need First](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Running the Website](#running-the-website)
4. [Building for Deployment](#building-for-deployment)
5. [Troubleshooting](#troubleshooting)
6. [FAQ](#faq)

---

## Prerequisites
### What You Need to Install First

Before you can run the website, you need to install **Node.js** (which includes npm - the tool that manages project dependencies).

### ✅ Step 1: Install Node.js on Windows

#### Option A: Download from Website (Easiest)

1. **Go to Node.js website:**
   - Open your browser and go to: https://nodejs.org/
   
2. **Download LTS Version:**
   - Click the big green button labeled **"LTS"** (Long Term Support)
   - This will download the `.msi` installer file
   
3. **Run the Installer:**
   - Find the downloaded file (usually in your `Downloads` folder)
   - Double-click it
   - Click **"Next"** through all the windows
   - Accept the License Agreement
   - Keep all default settings
   - Click **"Install"**
   - Click **"Finish"**

4. **Verify Installation:**
   - Press `Windows Key` + `R`
   - Type `cmd` and press Enter
   - In the black window that opens, type:
     ```
     node --version
     ```
   - You should see a version number like `v22.x.x`
   - Type:
     ```
     npm --version
     ```
   - You should see a version number like `11.x.x`
   
   ✅ **If you see version numbers, you're ready to go!**

---

## Installation Steps
### Getting the Project Ready to Run

### ✅ Step 2: Open the Project Folder

1. **Find your project folder:**
   - The path is: `x:\ELIE\ecchi`
   - You can use File Explorer to navigate there

2. **Open Command Prompt in this folder:**
   - Hold `Shift` key and **Right-click** in an empty area of the folder
   - Select **"Open PowerShell window here"** or **"Open Command Prompt window here"**
   - A black/blue window should open

   **Alternative method:**
   - Press `Windows Key` + `R`
   - Type: `cmd`
   - Press Enter
   - Type: `cd x:\ELIE\ecchi`
   - Press Enter

### ✅ Step 3: Install Project Dependencies

In the command window, type this command and press Enter:

```bash
npm install
```

**What this does:**
- Downloads all the necessary files the project needs to run
- This may take 2-5 minutes
- You'll see lots of text appearing - this is normal!
- Wait until you see a message like `added 200+ packages` and the cursor returns

**What to expect:**
```
npm notice
npm notice Welcome to npm!
npm notice New minor version of npm available: 11.x.x → 11.x.x
...
added 200+ packages, and audited 300+ packages in 2m 30s
```

✅ **Installation is complete!**

---

## Running the Website
### Start the Development Server

### ✅ Step 4: Start the Server

1. **Make sure you're in the project folder:**
   - Your command window should show something like: `x:\ELIE\ecchi>`

2. **Type this command and press Enter:**
   ```bash
   npm run dev
   ```

3. **Wait for the message:**
   - You'll see text like:
   ```
   ➜  Local:   http://localhost:3000/
   ➜  Press q to quit
   ```

### ✅ Step 5: Open the Website in Your Browser

1. **Copy the URL from the command window:**
   - Look for: `http://localhost:3000/`

2. **Paste it into your browser:**
   - Open your favorite browser (Chrome, Edge, Firefox, etc.)
   - Click on the address bar
   - Paste the URL: `http://localhost:3000/`
   - Press Enter

3. **You should see the Candymouz website!**
   - Homepage should load with the design
   - Try clicking on different pages in the navigation menu
   - Try resizing the browser to see it adapt to different screen sizes

### ✅ Making Changes While Running

1. **The website auto-updates!**
   - Open any file in the project with a text editor
   - Make a change (e.g., change text in a page)
   - Save the file (`Ctrl + S`)
   - Watch the browser - it updates automatically!

2. **Stop the server when done:**
   - Click on the command window
   - Press `q` key
   - The server will stop

---

## Building for Deployment
### Create the Final Website Files for Publishing

### ✅ Step 6: Build the Website

When you're ready to publish the website online, follow these steps:

1. **Open command window in the project folder** (as described in Step 2)

2. **Type this command and press Enter:**
   ```bash
   npm run build
   ```

3. **Wait for the build to complete:**
   - You'll see progress messages
   - Look for: `✓ 123 modules transformed` and `dist/index.html   1.23 kB`
   - Build usually takes 30-60 seconds

4. **New folder created:**
   - A new folder called `dist` is created in your project
   - This folder contains all the files needed to publish the website

### ✅ Step 7: Test the Build Locally (Optional)

Before uploading to the internet, test the build:

1. **In the same command window, type:**
   ```bash
   npm run preview
   ```

2. **You'll see a message with a URL:**
   - Copy the URL (usually `http://localhost:4173/`)
   - Paste it into your browser
   - The website should look the same as when you ran `npm run dev`

3. **Stop the preview:**
   - Press `q` in the command window

---

## Troubleshooting
### Common Problems & Solutions

### ❌ Problem: "npm is not recognized"

**Cause:** Node.js wasn't properly installed

**Solution:**
1. Restart your computer
2. Check that Node.js installed correctly:
   - Press `Windows Key` + `R`
   - Type `cmd`
   - Type `node --version`
3. If still not working, uninstall and reinstall Node.js

---

### ❌ Problem: "Port 3000 is already in use"

**Cause:** Another program is using port 3000

**Solution - Option 1 (Easy):**
1. Restart your computer
2. Run `npm run dev` again

**Solution - Option 2 (Advanced):**
1. In command window, type:
   ```bash
   npm run dev -- --port=3001
   ```
2. The website will run on `http://localhost:3001/` instead

---

### ❌ Problem: Website Shows "Cannot GET /"

**Cause:** The development server isn't running properly

**Solution:**
1. Close the browser tab
2. Stop the server (press `q`)
3. Type: `npm run dev` again
4. Wait for the `Local: http://localhost:3000/` message
5. Refresh the browser

---

### ❌ Problem: Changes Don't Show Up After Saving

**Cause:** The browser cache or server didn't update

**Solution:**
1. Press `Ctrl + Shift + Delete` to clear browser cache
2. Or press `Ctrl + F5` to hard refresh
3. Stop the server and run `npm run dev` again

---

### ❌ Problem: "No such file or directory" or "Command not found"

**Cause:** You're not in the right folder

**Solution:**
1. Double-check the path: `x:\ELIE\ecchi`
2. Use File Explorer to navigate there
3. Hold `Shift` + Right-click in the folder
4. Select "Open PowerShell window here"
5. Try the command again

---

### ❌ Problem: Installation Takes Too Long or Gets Stuck

**Cause:** Internet connection issue or package server problem

**Solution:**
1. Press `Ctrl + C` to cancel
2. Wait 5 minutes
3. Try again: `npm install`
4. If it keeps failing, try:
   ```bash
   npm install --verbose
   ```
   This shows detailed progress

---

## FAQ
### Questions from Beginners

### Q1: What's Node.js and npm?

**A:** Node.js is a tool that lets JavaScript run on your computer (not just in browsers). npm is like an "app store" for code libraries. When you run `npm install`, it downloads libraries your project needs.

---

### Q2: Can I close the command window while the website runs?

**A:** No! If you close it, the website stops working. You need to keep it open and running. If you want to use the command window for other things, you can open a second command window.

---

### Q3: What's the difference between `npm run dev` and `npm run build`?

**A:** 
- **`npm run dev`** = Testing mode (slow but shows errors, auto-reloads)
- **`npm run build`** = Publishing mode (fast, ready for the internet)

Use `dev` while working, use `build` when done.

---

### Q4: Where do I upload the `dist` folder?

**A:** After running `npm run build`, you can upload the `dist` folder to:
- **Vercel** (easiest): https://vercel.com
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com
- Any web hosting service

---

### Q5: Can I edit files while the server is running?

**A:** Yes! Edit any file, save it, and the browser automatically refreshes. Very helpful for testing changes!

---

### Q6: What if I want to work on the project tomorrow?

**A:** Just:
1. Open command window in `x:\ELIE\ecchi`
2. Type `npm run dev`
3. That's it! No need to reinstall.

---

### Q7: My antivirus blocked the installation. What do I do?

**A:** This is normal - npm downloads many files. Allow the download:
1. Check your antivirus notification
2. Click "Allow" or "Trust"
3. Run `npm install` again

---

### Q8: How much disk space does this need?

**A:** 
- Project folder: ~500 MB
- Node.js: ~1 GB
- Total: ~1.5 GB

Make sure you have at least 2 GB free.

---

### Q9: Can I use a different browser?

**A:** Yes! Any browser works:
- Chrome
- Firefox
- Edge
- Safari
- Opera
- etc.

---

### Q10: What if I want to reset everything?

**A:** Follow these steps:
1. Close the command window
2. Find the `node_modules` folder in your project
3. Delete it
4. Delete the `dist` folder (if it exists)
5. Delete `package-lock.json`
6. Open command window and run `npm install` again

This reinstalls everything fresh.

---

## Quick Reference Cheat Sheet

### Essential Commands

```bash
# First time setup
npm install

# Start development server (use this for testing)
npm run dev

# Build for production (use when done developing)
npm run build

# Preview the build locally
npm run preview

# Stop the server
q  (press this key in command window)

# Clean up
npm run clean
```

### Keyboard Shortcuts

| Action | Keys |
|--------|------|
| Open Command Prompt | `Windows Key + R`, type `cmd` |
| Clear screen | `cls` + Enter |
| Copy | `Ctrl + C` |
| Paste | `Ctrl + V` |
| Hard Refresh Browser | `Ctrl + Shift + Delete` |
| Browser Refresh | `F5` or `Ctrl + R` |
| Stop Server | `Ctrl + C` |

---

## Success Checklist

✅ **You're ready when:**

- [ ] Node.js installed (verify with `node --version`)
- [ ] npm installed (verify with `npm --version`)
- [ ] In project folder `x:\ELIE\ecchi`
- [ ] Ran `npm install` successfully
- [ ] Ran `npm run dev` and saw `http://localhost:3000/`
- [ ] Website loads in browser
- [ ] Can see all 6 pages (Home, Shop, Blog, Our Story, Community, Contact)
- [ ] Navigation works by clicking menu items
- [ ] Website looks good on phone screen size too

If all checked ✅, **you're done!** 🎉

---

## Getting Help

If you're stuck:

1. **Check the [Troubleshooting](#troubleshooting) section** - your issue is probably there
2. **Check the [FAQ](#faq)** - common questions are answered
3. **Look at error messages carefully** - they usually tell you what's wrong
4. **Try restarting everything:**
   - Close command window
   - Close browser
   - Open new command window
   - Run `npm run dev` again

---

## Next Steps

Once the website is running:

1. **Edit content:**
   - Open files in `src/pages/` to edit page content
   - Save files and see changes in browser instantly

2. **Add new pages:**
   - See [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) for instructions

3. **Change colors/design:**
   - Edit `src/index.css` to customize the look

4. **Publish online:**
   - Run `npm run build`
   - Upload `dist` folder to Vercel, Netlify, or other hosting

---

## Support Documents

- 📖 [README.md](README.md) - Project overview
- 🏗️ [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - How everything is organized
- 👨‍💻 [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) - Code examples and patterns
- ⚡ [QUICK_START.md](QUICK_START.md) - Quick reference

---

**Ready to get started? Jump to [Installation Steps](#installation-steps)!** 🚀

---

*Last Updated: 2026*  
*For: Candymouz Multi-Page Website*  
*Windows Only (Windows 10/11 Recommended)*
