# TUMO Task Manager - Student Project

A personal task manager web application built with HTML, CSS, and JavaScript. By the end of this 4-week program, you'll have a fully functional task manager deployed online!

## What You'll Build

A task manager app where you can:
- ✅ Add new tasks
- ✅ Mark tasks as complete
- ✅ Delete tasks
- ✅ Save your tasks automatically (they stay even after closing the browser!)
- ✅ Use it on any device (mobile, tablet, computer)

**See it in action:** demo will be previewed from Club Instructor.

---

## Getting Started

### Step 1: Get Your Own Copy of This Project

**Option A: Use This Template (If viewing on GitHub)**
1. Click the green "Use this template" button at the top
2. Name your repository: `tumo-task-manager`
3. Make it **Public** (so you can show it off!)
4. Click "Create repository from template"

**Option B: Clone This Repository**
1. Click the green "Code" button
2. Copy the HTTPS URL
3. Open Terminal (Mac) or Command Prompt (Windows)
4. Run these commands:
   ```bash
   cd Desktop  # or wherever you want to save the project
   git clone [PASTE_THE_URL_HERE]
   cd dev-tumo-task-manager
   ```

---

### Step 2: Open the Project

1. Open **VS Code**
2. Go to **File → Open Folder**
3. Select your `dev-tumo-task-manager` folder
4. You should see these files:
   ```
   dev-tumo-task-manager/
   ├── index.html          # The structure of your app
   ├── style.css           # The styling (colors, layout)
   ├── script.js           # The functionality (you'll work on this!)
   ├── README.md           # This file!
   └── STUDENT_GUIDE.md    # Week-by-week instructions
   ```

---

### Step 3: View Your App in the Browser

**Method 1: Live Server (Recommended)**
1. Install [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Your app opens in the browser automatically!

**Method 2: Direct File Open**
1. Find `index.html` in your file explorer/finder
2. Double-click to open it in your browser
3. When you make changes, save and refresh the page

---

## Project Structure

### `index.html` - The Structure
This file contains the HTML structure of your app. It's already complete! You'll customize the text and learn how it all connects.

**Key sections:**
- Header with title
- Form to add tasks
- Task statistics
- Task list (where tasks appear)
- Empty state message

### `style.css` - The Style
This file contains all the styling. It's also complete! You'll customize colors and gradients in Week 1.

**Key features:**
- Beautiful gradient background
- Responsive design (works on mobile!)
- Smooth animations
- Modern, clean look

### `script.js` - The Functionality
This is where you'll do most of your work! The file has helpful TODO comments showing you where to add code.

**What you'll build:**
- Week 2: Add, delete, and complete tasks
- Week 3: Save tasks to localStorage
- Week 4: Final polish and deployment

---

## Week-by-Week Plan

### Week 1: Foundation & Setup
- ✅ Understand HTML structure
- ✅ Customize colors and gradients
- ✅ Set up Git and GitHub
- ✅ Push your first commit

### Week 2: Making It Interactive
- ✅ Learn JavaScript basics
- ✅ Add tasks dynamically
- ✅ Delete tasks
- ✅ Mark tasks as complete

### Week 3: Data Persistence & Polish
- ✅ Save tasks to localStorage
- ✅ Load tasks when page opens
- ✅ Polish the UI
- ✅ Test on mobile

### Week 4: Deploy to the World
- ✅ Final testing and bug fixes
- ✅ Write professional README
- ✅ Deploy to Vercel
- ✅ Present your project!

**Detailed instructions:** See `STUDENT_GUIDE.md`

---

## Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling and layout
- **JavaScript** - Interactivity and logic
- **localStorage** - Saving data in the browser
- **Git & GitHub** - Version control
- **Vercel** - Hosting and deployment

---

## How to Customize (Week 1)

### Change the Colors

1. Open `style.css`
2. Find line 13 (the background gradient)
3. Replace with your favorite gradient:
   ```css
   /* Ocean Breeze */
   background: linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%);

   /* Sunset Orange */
   background: linear-gradient(135deg, #FF512F 0%, #F09819 100%);

   /* Cotton Candy */
   background: linear-gradient(135deg, #FFA8C5 0%, #C471ED 100%);
   ```

4. Update matching colors on lines: 42, 90, 134, 159

### Change the Title

1. Open `index.html`
2. Find line 15: `<h1>My Task Manager</h1>`
3. Change to something personal like:
   - "[Your Name]'s Task Manager"
   - "Super Productive Tasks"
   - "Get Stuff Done!"

---

## Git Workflow

### First Time Setup

```bash
# Check if Git is installed
git --version

# Configure Git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Regular Workflow (After Making Changes)

```bash
# See what changed
git status

# Stage all changes
git add .

# Commit with a descriptive message
git commit -m "Describe what you changed"

# Push to GitHub
git push
```

### Example Commit Messages
- "Customized colors to ocean theme"
- "Added JavaScript functionality for adding tasks"
- "Implemented localStorage for data persistence"
- "Fixed bug with delete button"

---

## Common Issues & Solutions

### The page looks broken!
- Did you save all files? (Cmd+S on Mac, Ctrl+S on Windows)
- Try refreshing the browser (Cmd+R or Ctrl+R)
- Check the browser console for errors (F12 → Console tab)

### My changes aren't showing up!
- Make sure you saved the file
- Do a hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+F5 (Windows)
- Check that you're editing the right file

### Git is asking for username/password!
- Use a Personal Access Token instead of password
- See: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token

### Live Server isn't working!
- Make sure the extension is installed
- Try closing and reopening VS Code
- Or just open `index.html` directly in your browser

---

## Resources

### Learning Resources
- [MDN Web Docs](https://developer.mozilla.org/) - Web development reference
- [JavaScript.info](https://javascript.info/) - Modern JavaScript tutorial
- [CSS-Tricks](https://css-tricks.com/) - CSS tips and tricks
- [freeCodeCamp](https://www.freecodecamp.org/) - Free coding courses

### Tools
- [CSS Gradient Generator](https://cssgradient.io/) - Create custom gradients
- [ColorHunt](https://colorhunt.co/) - Color palette inspiration
- [Can I Use](https://caniuse.com/) - Browser compatibility checker

### GitHub & Deployment
- [GitHub Guides](https://guides.github.com/) - Learn Git and GitHub
- [Vercel Documentation](https://vercel.com/docs) - Deployment guide

---

## Need Help?

1. **Check the console** - Press F12 and look for error messages
2. **Read the error message** - It usually tells you what's wrong!
3. **Ask your instructor** - That's what they're here for!
4. **Help a classmate** - Teaching others helps you learn too
5. **Google it** - Most coding problems have been solved before

---

## Your Portfolio

By completing this project, you'll have:
- ✅ A working web application
- ✅ Code on GitHub (your portfolio!)
- ✅ A live-deployed website
- ✅ Real development experience
- ✅ Something to show future employers or schools

**This is just the beginning!** After this course, you can:
- Add more features (due dates, categories, search)
- Build other projects (portfolio site, game, etc.)
- Learn frameworks like React
- Contribute to open source projects

---

## Acknowledgments

Built as part of the **TUMO Web Development Club** program.

- Instructor: Nensi Ahmetbeja
- Program: TUMO Web Development Club
- Duration: 4 weeks
- Year: 2024

---

## License

This project is created for educational purposes as part of TUMO Web Development Club.

Feel free to customize, extend, and make it your own!

---

**Let's build something amazing! 🚀**

Start with `STUDENT_GUIDE.md` for step-by-step instructions.
