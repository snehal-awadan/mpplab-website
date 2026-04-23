# How to Download & Setup This Project on Your Local System

---

## 📥 **STEP 1: DOWNLOAD THE PROJECT FROM FIGMA MAKE**

### **Method 1: Export Button (Recommended)**

1. **Look for the Export/Download button** in the Figma Make interface
   - Usually at the top right corner
   - May say "Export", "Download", or have a download icon ⬇️

2. **Click Export/Download**
   - This will download a `.zip` file containing all your code
   - File name will be something like `eduplatform.zip` or `project.zip`

3. **Save the file** to your Downloads folder

---

### **Method 2: Copy Files Manually (If export not available)**

If there's no export button, you can copy the code manually:

1. **Create a new folder** on your computer:
   ```
   Documents/EduPlatform
   ```

2. **Copy each file** from the Figma Make file explorer to your local folder
   - I'll provide the complete file list below

---

## 📂 **STEP 2: EXTRACT THE PROJECT**

1. **Navigate to your Downloads folder**

2. **Find the downloaded `.zip` file**

3. **Extract/Unzip it:**
   - **Windows:** Right-click → "Extract All" → Choose destination
   - **Mac:** Double-click the .zip file
   - **Linux:** Right-click → "Extract Here"

4. **Move the extracted folder** to a convenient location:
   ```
   C:\Users\YourName\Documents\EduPlatform  (Windows)
   /Users/YourName/Documents/EduPlatform    (Mac)
   ~/Documents/EduPlatform                   (Linux)
   ```

---

## 🛠️ **STEP 3: INSTALL PREREQUISITES**

### **Check if you have Node.js:**

Open Terminal (Mac/Linux) or Command Prompt (Windows):

```bash
node --version
npm --version
```

**If you see version numbers (like v18.x.x or v20.x.x):**
✅ You're good! Skip to Step 4.

**If you get "command not found" or error:**
❌ You need to install Node.js

---

### **Install Node.js:**

1. Go to: **https://nodejs.org/**

2. **Download the LTS version** (Long Term Support)
   - For Windows: Download the `.msi` installer
   - For Mac: Download the `.pkg` installer
   - For Linux: Use your package manager

3. **Run the installer:**
   - Click "Next" through the installation
   - Accept default settings
   - Complete the installation

4. **Restart your terminal/command prompt**

5. **Verify installation:**
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers now!

---

## 💻 **STEP 4: OPEN PROJECT IN TERMINAL**

### **Windows:**

**Option A: Using File Explorer**
1. Navigate to your project folder in File Explorer
2. Click on the address bar at the top
3. Type `cmd` and press Enter
4. Command Prompt opens in that folder ✅

**Option B: Using Command Prompt**
1. Press `Win + R`
2. Type `cmd` and press Enter
3. Navigate to your folder:
   ```bash
   cd C:\Users\YourName\Documents\EduPlatform
   ```

---

### **Mac:**

**Option A: Using Finder**
1. Open Finder and navigate to your project folder
2. Right-click the folder
3. Services → "New Terminal at Folder"

**Option B: Using Terminal**
1. Open Terminal (Cmd + Space, type "Terminal")
2. Navigate to your folder:
   ```bash
   cd ~/Documents/EduPlatform
   ```

---

### **Linux:**

1. Open Terminal
2. Navigate to your folder:
   ```bash
   cd ~/Documents/EduPlatform
   ```

---

## 📦 **STEP 5: INSTALL PROJECT DEPENDENCIES**

In the terminal (inside your project folder), run:

```bash
npm install
```

**What happens:**
- This reads the `package.json` file
- Downloads all required packages (React, Vite, Tailwind, etc.)
- Creates a `node_modules` folder (may be 100-300 MB)
- Takes 2-5 minutes depending on internet speed

**You'll see output like:**
```
added 423 packages, and audited 424 packages in 2m

53 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

✅ **If you see this, installation was successful!**

---

## ⚠️ **TROUBLESHOOTING INSTALLATION**

### **Error: "npm: command not found"**
**Solution:** Node.js not installed properly. Reinstall Node.js and restart terminal.

---

### **Error: "EACCES: permission denied"**
**Solution (Mac/Linux):** Run with sudo:
```bash
sudo npm install
```

---

### **Error: "network timeout" or "ETIMEDOUT"**
**Solution:** 
- Check internet connection
- Try again (sometimes servers are slow)
- Or use a different network

---

### **Error: "shasum check failed"**
**Solution:** Clear npm cache and try again:
```bash
npm cache clean --force
npm install
```

---

## 🚀 **STEP 6: RUN THE PROJECT**

Once installation is complete, run:

```bash
npm run dev
```

**You'll see:**
```
  VITE v6.3.5  ready in 523 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

✅ **Your server is running!**

---

## 🌐 **STEP 7: OPEN IN BROWSER**

1. Open your web browser (Chrome, Firefox, Edge, Safari)

2. Go to the URL shown in terminal:
   ```
   http://localhost:5173/
   ```

3. **Your website is now running!** 🎉

---

## 🎯 **VERIFY EVERYTHING WORKS**

Test these features:

- [ ] Homepage loads with hero section
- [ ] Navigation bar works (Home, About, Collaborators, Courses)
- [ ] Click "About" page - loads successfully
- [ ] Click "Collaborators" page - team members visible
- [ ] Click "Courses" page - course catalog shows
- [ ] Search courses - type something in search box
- [ ] Filter courses - click category buttons
- [ ] Click a course - course detail page opens
- [ ] Open chatbot - click floating button bottom-right
- [ ] Type in chatbot - it responds
- [ ] Test mobile view - press F12, click phone icon
- [ ] All images load properly

✅ **If all work, you're ready to present!**

---

## 📁 **PROJECT STRUCTURE YOU SHOULD SEE**

After extraction, your folder should look like this:

```
EduPlatform/
├── node_modules/           (created after npm install)
├── public/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── Layout.tsx
│   │   │   └── FloatingChatbot.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Collaborators.tsx
│   │   │   ├── CoursesPage.tsx
│   │   │   ├── CourseDetail.tsx
│   │   │   └── NotFound.tsx
│   │   ├── App.tsx
│   │   └── routes.tsx
│   ├── styles/
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   └── theme.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── guidelines/
│   ├── Presentation-Speech.md
│   ├── Setup-Guide.md
│   └── Download-and-Setup-Guide.md
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

**Important folders:**
- `src/` - All your code
- `node_modules/` - Dependencies (created after npm install)
- `public/` - Static assets
- `guidelines/` - Documentation

---

## 🎨 **STEP 8: OPEN IN CODE EDITOR (OPTIONAL)**

To view/edit the code:

### **Option 1: VS Code (Recommended)**

1. **Download VS Code:** https://code.visualstudio.com/
2. **Install it**
3. **Open VS Code**
4. **File → Open Folder**
5. **Select your project folder**
6. **Now you can see and edit all files!**

**Recommended Extensions:**
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter

---

### **Option 2: Other Editors**

- **Sublime Text:** https://www.sublimetext.com/
- **Atom:** https://atom.io/
- **WebStorm:** https://www.jetbrains.com/webstorm/
- **Notepad++** (Windows): https://notepad-plus-plus.org/

---

## 🔄 **DAILY WORKFLOW**

### **Every time you want to run the project:**

1. **Open terminal in project folder**
   ```bash
   cd ~/Documents/EduPlatform
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   ```
   http://localhost:5173/
   ```

4. **When done, stop server**
   ```
   Press Ctrl + C in terminal
   ```

---

## 💾 **BACKUP YOUR PROJECT**

### **Method 1: Copy the folder**
- Right-click project folder → Copy
- Paste to external drive or cloud storage

### **Method 2: Use Git (Advanced)**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/yourrepo.git
git push -u origin main
```

---

## 🌍 **DEPLOY ONLINE (MAKE IT ACCESSIBLE FROM INTERNET)**

### **Quick Deploy with Vercel (Free):**

1. **Create account:** https://vercel.com/signup

2. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

3. **Login:**
   ```bash
   vercel login
   ```

4. **Deploy:**
   ```bash
   vercel
   ```

5. **Follow prompts:**
   - Set up and deploy? `Y`
   - Which scope? Choose your account
   - Link to existing project? `N`
   - What's your project's name? `eduplatform`
   - In which directory is your code? `./`
   - Want to override settings? `N`

6. **Get your live URL:**
   ```
   https://eduplatform-xyz123.vercel.app
   ```

**Now anyone can access your website!** 🌐

---

## 📱 **TEST ON MOBILE DEVICE**

### **Option 1: Using Browser Dev Tools**
1. Open your website: `http://localhost:5173/`
2. Press `F12` to open DevTools
3. Click the phone/tablet icon (top-left)
4. Select different device sizes

### **Option 2: On Your Actual Phone**

**Requirements:**
- Phone and computer on same WiFi network

**Steps:**

1. **Find your computer's local IP:**

   **Windows:**
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.5)

   **Mac/Linux:**
   ```bash
   ifconfig | grep "inet "
   ```
   Look for address like 192.168.1.5

2. **Run dev server with network access:**
   ```bash
   npm run dev -- --host
   ```

3. **On your phone browser, go to:**
   ```
   http://YOUR_IP_ADDRESS:5173/
   ```
   Example: `http://192.168.1.5:5173/`

4. **Your website loads on phone!**

---

## 📋 **COMPLETE SETUP CHECKLIST**

### **Before First Run:**
- [ ] Node.js installed (`node --version` works)
- [ ] Project downloaded and extracted
- [ ] Terminal opened in project folder
- [ ] `npm install` completed successfully
- [ ] No error messages

### **Testing:**
- [ ] `npm run dev` runs without errors
- [ ] Browser opens to `http://localhost:5173/`
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Images display properly
- [ ] Chatbot opens and responds
- [ ] Mobile view tested

### **For Presentation:**
- [ ] Project name customized (optional)
- [ ] Contact info updated (optional)
- [ ] All pages visited and verified
- [ ] Presentation speech guide reviewed
- [ ] Browser bookmarks set to key pages

---

## 🆘 **COMMON ISSUES & SOLUTIONS**

### **Issue: "Cannot find package.json"**
**Solution:** You're not in the project folder. Use `cd` to navigate:
```bash
cd path/to/EduPlatform
```

---

### **Issue: Port 5173 already in use**
**Solution:** Another process is using that port
```bash
# Use different port
npm run dev -- --port 3000

# Then open: http://localhost:3000/
```

---

### **Issue: White/blank page in browser**
**Solution:** 
1. Press `F12` to open browser console
2. Look for red errors
3. Usually means missing dependency - run `npm install` again

---

### **Issue: Images not loading**
**Solution:** 
- Check internet connection (images load from Unsplash)
- Unsplash might be blocked - check firewall
- Some corporate networks block image CDNs

---

### **Issue: "Module not found" error**
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

### **Issue: Slow installation**
**Solution:** 
- Normal for first time (2-5 minutes)
- If > 10 minutes, cancel (Ctrl+C) and try again
- Check internet speed

---

## 🎓 **QUICK REFERENCE**

### **Initial Setup (ONE TIME):**
```bash
# 1. Navigate to project
cd ~/Documents/EduPlatform

# 2. Install dependencies
npm install

# 3. Run project
npm run dev
```

### **Daily Use (EVERY TIME):**
```bash
# 1. Navigate to project
cd ~/Documents/EduPlatform

# 2. Run project
npm run dev

# 3. Open browser to: http://localhost:5173/

# 4. When done, press: Ctrl + C
```

### **Build for Production:**
```bash
npm run build
```
Creates optimized files in `/dist` folder

### **Deploy:**
```bash
vercel
```
Deploys to internet

---

## ✅ **YOU'RE READY!**

Follow these steps in order:
1. ✅ Download project from Figma Make
2. ✅ Extract to your computer
3. ✅ Install Node.js (if needed)
4. ✅ Open terminal in project folder
5. ✅ Run `npm install`
6. ✅ Run `npm run dev`
7. ✅ Open `http://localhost:5173/`
8. ✅ Test all features
9. ✅ Practice presentation

**Your professional educational platform is ready to showcase!** 🚀

---

## 📞 **NEED MORE HELP?**

**Check these in order:**

1. **Read error messages carefully** - they usually tell you what's wrong
2. **Google the error** - copy exact error message
3. **Check Node.js version** - should be v18+ or v20+
4. **Clear and reinstall** - delete node_modules, run npm install again
5. **Try different port** - maybe 5173 is blocked
6. **Check firewall** - might be blocking npm or Node.js

**Still stuck?** Share the error message and I can help!

---

**Good luck! You've got this!** 💪🎉
