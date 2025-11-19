# Setup Instructions - Week 1

**Print this page and follow along!**

---

## Before Class Checklist

Make sure you have these installed on your computer:

- [ ] **VS Code** - Download from [code.visualstudio.com](https://code.visualstudio.com/)
- [ ] **Git** - Download from [git-scm.com](https://git-scm.com/)
- [ ] **Chrome or Firefox** - Any modern web browser
- [ ] **GitHub Account** - Sign up at [github.com](https://github.com/)

---

## Getting the starter template

Your instructor will share a GitHub repository link with you.

**Option 1: Use This Template (Recommended)**
1. Go to the repository link your instructor shared
2. Click the green **"Use this template"** button
3. Name your repository: `tumo-task-manager`
4. Make it **Public**
5. Click **"Create repository from template"**
6. You now have your own copy!

**Option 2: Clone the Repository**
1. Go to the repository link
2. Click the green **"Code"** button
3. Copy the HTTPS URL
4. Open Terminal (Mac) or Command Prompt (Windows)
5. Run:
   ```bash
   cd Desktop
   git clone [PASTE_URL_HERE]
   cd dev-tumo-task-manager
   ```

---

## Opening in VS Code

1. Open **VS Code**
2. Go to **File → Open Folder**
3. Select your `dev-tumo-task-manager` folder
4. Click **Select Folder**

You should see:
```
dev-tumo-task-manager/
├── index.html
├── style.css
├── script.js
├── README.md
└── STUDENT_GUIDE.md
```

---

## Viewing in Browser

**Method 1: Live Server (Recommended)**

1. In VS Code, install **Live Server extension**:
   - Click Extensions icon (or press Cmd+Shift+X / Ctrl+Shift+X)
   - Search for "Live Server"
   - Click Install

2. Right-click on `index.html`
3. Select **"Open with Live Server"**
4. Your app opens in browser!

**Method 2: Direct Open**

1. Find `index.html` in Finder/File Explorer
2. Right-click → Open with → Chrome (or Firefox)
3. When you make changes, save and refresh the page

---

## Week 1: Customize Your Colors

**Step 1: Choose a Gradient**

Your instructor will show you gradient options. Pick your favorite!

Examples:
```css
/* Ocean Breeze */
background: linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%);

/* Sunset Orange */
background: linear-gradient(135deg, #FF512F 0%, #F09819 100%);

/* Cotton Candy */
background: linear-gradient(135deg, #FFA8C5 0%, #C471ED 100%);
```

**Step 2: Update style.css**

1. Open `style.css`
2. Find **line 13**
3. Replace the gradient
4. Note your primary color (first color in gradient)

**Step 3: Update Matching Colors**

Update these lines with your primary color:
- Line 42 (title color)
- Line 90 (button color)
- Line 134 (task border)
- Line 159 (checkbox color)

**Step 4: Save and See**

- Save: **Cmd+S** (Mac) or **Ctrl+S** (Windows)
- If using Live Server: Page updates automatically
- If not: Refresh browser

---

## Customize the Text

**In `index.html`:**

1. Change the title (line 15):
   ```html
   <h1>My Task Manager</h1>
   ```

2. Change the subtitle (line 16):
   ```html
   <p class="subtitle">Stay organized, get things done</p>
   ```

---

## Git Setup (First Time Only)

**Configure Git:**

Open Terminal/Command Prompt and run:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

## Push to GitHub

**Create Repository:**

1. Go to [github.com](https://github.com)
2. Click **+** → **New repository**
3. Name: `tumo-task-manager`
4. Make it **Public**
5. **Don't** check "Initialize with README"
6. Click **Create repository**

**Connect and Push:**

GitHub shows you commands. Run them in Terminal:

```bash
# Make sure you're in the project folder
cd /path/to/dev-tumo-task-manager

# Add all files
git add .

# Create commit
git commit -m "Initial commit: My customized task manager"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/tumo-task-manager.git

# Push
git branch -M main
git push -u origin main
```

**Verify:**
- Refresh your GitHub repository page
- You should see all your files!

---

## Common Problems

### "Git not found"
→ Install Git from [git-scm.com](https://git-scm.com/)

### "Live Server not working"
→ Make sure extension is installed. Restart VS Code.

### "My changes don't show"
→ Did you save? Try hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+F5 (Win)

### "Permission denied on GitHub"
→ Use a Personal Access Token. Ask your instructor!

### "I'm stuck!"
→ Ask your instructor or a classmate!

---

## End of Week 1 Checklist

- [ ] Opened project in VS Code
- [ ] Viewed app in browser
- [ ] Changed background gradient
- [ ] Updated matching colors (4 places)
- [ ] Customized title text
- [ ] Configured Git
- [ ] Created GitHub repository
- [ ] Pushed code to GitHub
- [ ] Verified on GitHub.com

**Great job! See you next week!**

---

## Resources

- **README.md** - Full project documentation
- **STUDENT_GUIDE.md** - Week-by-week detailed guide
- **Your Instructor** - Don't hesitate to ask questions!

---

**TUMO Web Development Club - Week 1**
