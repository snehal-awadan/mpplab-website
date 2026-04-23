# Complete Setup & Build Guide
## How to Run EduPlatform on Your System

---

## 📦 **WHAT YOU HAVE**

This is a **React + Vite** web application that's ready to run. Everything is already set up!

---

## 🖼️ **ABOUT IMAGES & ASSETS**

### **Images (Automatic - No Download Needed!)**

All images in this project are loaded from **Unsplash** using direct URLs. You DON'T need to download any images!

**How it works:**
```jsx
// Example from the code:
<img 
  src="https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?..."
  alt="Education"
/>
```

These images load automatically from the internet when you run the website. No local storage needed!

### **Logo (Text-based - No File Needed!)**

The logo uses a **Lucide React icon** (GraduationCap) + text. It's code-based, not an image file:

```jsx
<GraduationCap className="w-6 h-6 text-white" />
<span>EduPlatform</span>
```

**To customize the logo name:**
- Just change "EduPlatform" to your project name in:
  - `/src/app/components/Layout.tsx`
  - Search for "EduPlatform" and replace all occurrences

---

## 🚀 **STEP-BY-STEP SETUP INSTRUCTIONS**

### **Prerequisites** (One-time installation)

You need **Node.js** installed on your computer.

**Check if you have Node.js:**
```bash
node --version
```

If you see a version number (like v18.x.x or v20.x.x), you're good!

**If you DON'T have Node.js:**
1. Go to https://nodejs.org/
2. Download the LTS version
3. Install it
4. Restart your terminal/command prompt

---

### **Step 1: Navigate to Your Project Folder**

Open Terminal (Mac/Linux) or Command Prompt (Windows) and navigate to your project:

```bash
cd path/to/your/project
```

**Example:**
```bash
# Windows
cd C:\Users\YourName\Documents\EduPlatform

# Mac/Linux
cd ~/Documents/EduPlatform
```

---

### **Step 2: Install Dependencies**

Run this command ONCE (first time only):

```bash
npm install
```

**What this does:**
- Downloads all required packages
- Sets up React, Vite, Tailwind CSS, and all libraries
- Creates a `node_modules` folder (this may take 2-5 minutes)

**Alternative (if you have pnpm):**
```bash
pnpm install
```

---

### **Step 3: Run the Development Server**

Start the website:

```bash
npm run dev
```

**You'll see output like:**
```
  VITE v6.3.5  ready in 523 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### **Step 4: Open in Browser**

1. Open your web browser (Chrome, Firefox, Edge, Safari)
2. Go to: `http://localhost:5173/`
3. Your website is now running! 🎉

---

## 🛠️ **COMMON COMMANDS**

### **Development (Local Testing)**
```bash
npm run dev
```
- Runs the website locally
- Hot reload enabled (changes appear instantly)
- Press `Ctrl + C` to stop

### **Build for Production**
```bash
npm run build
```
- Creates optimized files in `/dist` folder
- These files are ready to deploy to a server
- Smaller file sizes, faster loading

### **Preview Production Build**
```bash
npm run build
npx vite preview
```
- Tests the production build locally
- See how it will look when deployed

---

## 📁 **PROJECT STRUCTURE EXPLAINED**

```
your-project/
├── src/
│   ├── app/
│   │   ├── App.tsx                 # Main app entry point
│   │   ├── routes.tsx              # All page routes defined here
│   │   ├── components/
│   │   │   ├── Layout.tsx          # Navigation, Footer (wrapper for all pages)
│   │   │   ├── FloatingChatbot.tsx # AI Chatbot widget
│   │   │   └── ui/                 # Pre-built UI components
│   │   └── pages/
│   │       ├── Home.tsx            # Homepage
│   │       ├── About.tsx           # About page
│   │       ├── Collaborators.tsx   # Team page
│   │       ├── CoursesPage.tsx     # Course catalog
│   │       ├── CourseDetail.tsx    # Individual course details
│   │       └── NotFound.tsx        # 404 page
│   └── styles/
│       ├── index.css               # Main styles
│       ├── tailwind.css            # Tailwind imports
│       └── theme.css               # Color scheme, variables
├── package.json                    # Project dependencies
├── vite.config.ts                  # Vite configuration
└── guidelines/
    ├── Guidelines.md               # Your project guidelines
    ├── Presentation-Speech.md      # Presentation script
    └── Setup-Guide.md              # This file!
```

---

## 🎨 **CUSTOMIZATION GUIDE**

### **1. Change Website Name**

**Find and replace** "EduPlatform" with your name:

**Files to edit:**
- `/src/app/components/Layout.tsx` (appears 4 times)
- `/src/app/pages/Home.tsx` (appears 2 times)

**VS Code Quick Replace:**
1. Press `Ctrl + Shift + F` (Windows) or `Cmd + Shift + F` (Mac)
2. Type: `EduPlatform`
3. Replace with: `Your Project Name`
4. Click "Replace All"

---

### **2. Change Color Scheme**

The gradient colors are defined in Tailwind classes:

**Current:** Blue to Purple (`from-blue-600 to-purple-600`)

**To change:**
- Search for `from-blue-600 to-purple-600` in all files
- Replace with your colors:
  - `from-green-600 to-teal-600` (Green theme)
  - `from-orange-600 to-red-600` (Warm theme)
  - `from-indigo-600 to-purple-600` (Purple theme)

**Available colors:** 
- blue, indigo, purple, pink, red, orange, yellow, green, teal, cyan, sky

---

### **3. Add Your Own Logo Image**

If you want a custom logo instead of the icon:

**Step 1:** Add your logo file to `/public/` folder
```
/public/
  └── logo.png
```

**Step 2:** Edit `/src/app/components/Layout.tsx`

**Find this code (line ~27):**
```jsx
<div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
  <GraduationCap className="w-6 h-6 text-white" />
</div>
```

**Replace with:**
```jsx
<img src="/logo.png" alt="Logo" className="w-10 h-10" />
```

---

### **4. Change Contact Information**

**Footer Email/Phone** - Edit `/src/app/components/Layout.tsx` (line ~102):
```jsx
<li>support@eduplatform.com</li>
<li>+1 (555) 123-4567</li>
```

Replace with your actual contact details.

---

### **5. Add/Modify Courses**

**Edit:** `/src/app/pages/CoursesPage.tsx` (line ~23)

**Add a new course to the array:**
```jsx
{
  id: "7",
  title: "Your New Course Title",
  category: "data-science", // or machine-learning, web-dev, cloud
  description: "Course description here",
  image: "https://images.unsplash.com/photo-YOUR-IMAGE-ID",
  instructor: "Instructor Name",
  duration: "8 weeks",
  students: "500",
  rating: 4.8,
  level: "Beginner", // or Intermediate, Advanced
  price: "$199",
}
```

---

### **6. Modify Team Members**

**Edit:** `/src/app/pages/Collaborators.tsx` (line ~6)

**Change team member info:**
```jsx
{
  name: "Your Name",
  role: "Your Role",
  expertise: "Your Expertise",
  bio: "Your bio description",
  image: "https://images.unsplash.com/photo-...",
  linkedin: "https://linkedin.com/in/yourprofile",
  email: "your.email@domain.com",
  github: "https://github.com/yourusername",
}
```

---

## 🌐 **DEPLOYMENT (Making it Live on Internet)**

### **Option 1: Vercel (Recommended - Free & Easy)**

**Steps:**
1. Create account at https://vercel.com
2. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Run in your project folder:
   ```bash
   vercel
   ```
4. Follow prompts
5. Your site is live! Get a URL like: `yourproject.vercel.app`

**Or use Vercel Dashboard:**
1. Push code to GitHub
2. Connect GitHub to Vercel
3. Auto-deploy on every push

---

### **Option 2: Netlify (Free)**

**Steps:**
1. Build your project:
   ```bash
   npm run build
   ```
2. Go to https://netlify.com
3. Drag & drop the `/dist` folder
4. Site is live!

**Or use Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy
```

---

### **Option 3: GitHub Pages (Free)**

**Steps:**
1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "vite build && gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

4. Enable GitHub Pages in repo settings

---

## 🔧 **TROUBLESHOOTING**

### **Problem: "Command not found: npm"**
**Solution:** Install Node.js from https://nodejs.org/

---

### **Problem: Port 5173 already in use**
**Solution:** 
```bash
# Kill the process or use different port
npm run dev -- --port 3000
```

---

### **Problem: Images not loading**
**Solution:** 
- Check internet connection (images load from Unsplash)
- Unsplash URLs might expire - use unsplash_tool to get fresh URLs

---

### **Problem: "Module not found"**
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

---

### **Problem: White screen / blank page**
**Solution:**
1. Open browser console (F12)
2. Check for errors
3. Usually a missing import or syntax error

---

### **Problem: Styling looks broken**
**Solution:**
```bash
# Rebuild Tailwind
npm run dev
# Or clear cache
rm -rf .vite
npm run dev
```

---

## 📸 **HOW TO GET NEW IMAGES**

### **Method 1: Use Unsplash URLs (Current Method)**

Already implemented! Images load from Unsplash automatically.

---

### **Method 2: Download and Use Local Images**

**If you want to host images locally:**

**Step 1:** Download images from Unsplash
- Go to https://unsplash.com/
- Search for your topic
- Download high-quality images

**Step 2:** Add images to `/public/images/` folder
```
/public/
  └── images/
      ├── hero-bg.jpg
      ├── course-1.jpg
      └── team-member-1.jpg
```

**Step 3:** Update image paths in code
**Change from:**
```jsx
<img src="https://images.unsplash.com/photo-..." />
```

**To:**
```jsx
<img src="/images/hero-bg.jpg" />
```

---

## 💡 **TIPS FOR YOUR PRESENTATION**

### **Before Presenting:**

1. **Test everything:**
   ```bash
   npm run dev
   ```
   Visit all pages, test chatbot, try search/filter

2. **Clear browser cache:** `Ctrl + Shift + R`

3. **Use full screen:** Press `F11` in browser

4. **Prepare multiple tabs:**
   - Tab 1: Homepage
   - Tab 2: Courses page
   - Tab 3: Course detail
   - Tab 4: Presentation speech guide

5. **Test on mobile view:**
   - Press `F12` → Click phone icon
   - Or use actual phone

---

## 📋 **QUICK REFERENCE COMMANDS**

```bash
# First time setup
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Stop server
Ctrl + C

# Install new package
npm install package-name

# Update all packages
npm update
```

---

## 🎯 **FINAL CHECKLIST BEFORE PRESENTING**

- [ ] `npm install` completed successfully
- [ ] `npm run dev` runs without errors
- [ ] All pages load correctly
- [ ] Images display properly
- [ ] Chatbot opens and responds
- [ ] Search/filter works on courses page
- [ ] Mobile view tested
- [ ] Contact info updated with your details
- [ ] Project name customized (if needed)
- [ ] Practiced navigation flow

---

## 🆘 **NEED HELP?**

### **Check Console for Errors:**
1. Open browser (Chrome/Firefox)
2. Press `F12`
3. Click "Console" tab
4. Look for red errors
5. Google the error message or share it for help

### **Common Error Messages:**

**"Cannot find module"**
→ Run `npm install`

**"Port already in use"**
→ Use different port: `npm run dev -- --port 3000`

**"Failed to compile"**
→ Check for syntax errors in recent changes

---

## ✅ **YOU'RE ALL SET!**

Your website is production-ready and professional. Just run `npm run dev` and start presenting!

**Quick Start:**
```bash
cd your-project-folder
npm install             # First time only
npm run dev             # Every time you want to run it
npm run dev -- --host   # to access the website from other system (with same network only)
```

Open browser → `http://localhost:5173/` 

---
