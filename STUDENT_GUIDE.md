# TUMO Task Manager - Student Guide

Your week-by-week guide to building a complete task manager web application!

---

## Program Overview

**Duration:** 4 weeks, 2 hours per week (8 hours total)
**What You'll Build:** A fully functional task manager with data persistence
**End Result:** A live website deployed to the internet + code on GitHub

---

## Week 1: Foundation & Setup

### Goals
- Understand the HTML structure
- Customize colors and styles
- Set up Git and GitHub
- Push your first commit

### What You'll Learn
- HTML structure and semantic elements
- CSS customization (colors, gradients)
- Git basics (add, commit, push)
- GitHub repository setup

---

### Activity 1: Explore the HTML Structure (15 min)

**Open `index.html` and find these 6 important IDs:**

| ID | Element | What It Does |
|----|---------|--------------|
| `task-form` | Form | Where users add new tasks |
| `task-input` | Input field | Text box for typing tasks |
| `task-list` | Unordered list | Container for all tasks |
| `empty-state` | Div | Message shown when no tasks |
| `total-tasks` | Span | Shows total task count |
| `completed-tasks` | Span | Shows completed count |

**Why are these important?**
In Week 2, you'll use JavaScript to interact with these elements using their IDs!

**Example:**
```javascript
// This is what you'll do in Week 2:
const taskInput = document.getElementById('task-input');
const taskText = taskInput.value; // Get what user typed!
```

---

### Activity 2: Customize Your Colors (20 min)

**Step 1: Choose Your Gradient**

Pick a gradient or create your own:

```css
/* Ocean Breeze - Professional */
background: linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%);

/* Sunset Orange - Energetic */
background: linear-gradient(135deg, #FF512F 0%, #F09819 100%);

/* Forest Green - Calm */
background: linear-gradient(135deg, #134E5E 0%, #71B280 100%);

/* Cotton Candy - Fun */
background: linear-gradient(135deg, #FFA8C5 0%, #C471ED 100%);
```

**Step 2: Update `style.css`**

1. Open `style.css`
2. **Line 13** - Replace the background gradient
3. Note the first color (e.g., `#2E3192`) - this is your **primary color**

**Step 3: Update Matching Colors**

Replace `#667eea` with your primary color in these lines:

- **Line 42** - Title color
  ```css
  header h1 {
      color: #667eea;  /* ← Change this */
  }
  ```

- **Line 90** - Button color
  ```css
  .btn-primary {
      background: #667eea;  /* ← Change this */
  }
  ```

- **Line 134** - Task border
  ```css
  .task-item {
      border-left: 4px solid #667eea;  /* ← Change this */
  }
  ```

- **Line 159** - Checkbox color
  ```css
  .task-checkbox {
      accent-color: #667eea;  /* ← Change this */
  }
  ```

**Step 4: Save and Refresh**
- Save: `Cmd+S` (Mac) or `Ctrl+S` (Windows)
- Refresh browser: `Cmd+R` (Mac) or `Ctrl+R` (Windows)

---

### Activity 3: Customize the Text (10 min)

**Make it personal!**

1. Open `index.html`
2. **Line 15** - Change the title:
   ```html
   <h1>My Task Manager</h1>
   ```
   Try:
   - "[Your Name]'s Tasks"
   - "Mission Control"
   - "Get Things Done"

3. **Line 16** - Change the subtitle:
   ```html
   <p class="subtitle">Stay organized, get things done</p>
   ```

4. **Line 26** - Change the input placeholder:
   ```html
   <input placeholder="What do you need to do?">
   ```

---

### Activity 4: Set Up Git & GitHub (30 min)

**Step 1: Check Git Installation**
```bash
git --version
```
If not installed, download from [git-scm.com](https://git-scm.com/)

**Step 2: Configure Git (First Time Only)**
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

**Step 3: Create GitHub Account**
1. Go to [github.com](https://github.com)
2. Sign up (it's free!)
3. Verify your email

**Step 4: Create Repository on GitHub**
1. Click the **+** icon → **New repository**
2. Name: `tumo-task-manager`
3. Make it **Public**
4. **Don't** check "Initialize with README" (we have one!)
5. Click "Create repository"

**Step 5: Connect Your Local Project**

GitHub will show you commands. Run these in your terminal:

```bash
# Make sure you're in the project folder
cd /path/to/dev-tumo-task-manager

# Initialize Git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: TUMO Task Manager starter"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/tumo-task-manager.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Step 6: Verify**
- Refresh your GitHub repository page
- You should see all your files!
- This is now part of your portfolio!

---

### Week 1 Homework

- [ ] Customize at least 3 colors in `style.css`
- [ ] Change the title in `index.html`
- [ ] Push your changes to GitHub:
  ```bash
  git add .
  git commit -m "Customized colors and title"
  git push
  ```
- [ ] Share your GitHub repository link with your instructor

---

## Week 2: Making It Interactive

### Goals
- Understand JavaScript basics
- Add tasks to the list
- Delete tasks
- Mark tasks as complete

### What You'll Learn
- JavaScript variables, arrays, objects
- Functions and event listeners
- DOM manipulation
- Creating elements dynamically

---

### JavaScript Basics Refresher

**Variables:**
```javascript
let taskName = "Learn JavaScript";  // Can change
const maxTasks = 100;  // Cannot change
```

**Arrays:**
```javascript
let tasks = ["Study HTML", "Learn CSS", "Build project"];
tasks.push("Deploy app");  // Add to end
console.log(tasks);  // See all tasks
```

**Objects:**
```javascript
let task = {
    id: 1,
    text: "Learn JavaScript",
    completed: false
};
console.log(task.text);  // Access property
```

**Functions:**
```javascript
function greet(name) {
    console.log("Hello, " + name);
}
greet("Student");  // Call the function
```

---

### Activity 1: Add Task Functionality (45 min)

Open `script.js` and find the form submit event listener (around line 35).

**Fill in the TODO section:**

```javascript
taskForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop page refresh

    // 1. Get the task text from input
    const taskText = taskInput.value.trim();

    // 2. Validation - don't add empty tasks
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // 3. Create a new task object
    const newTask = {
        id: generateId(),  // Helper function provided!
        text: taskText,
        completed: false
    };

    // 4. Add to tasks array
    tasks.push(newTask);

    // 5. Clear the input
    taskInput.value = '';

    // 6. Update the display
    renderTasks();

    console.log('Tasks:', tasks);  // See it in console!
});
```

**Test it:**
1. Save the file
2. Refresh browser
3. Type a task and click "Add Task"
4. Check the console (F12) - you should see your tasks array!

---

### Activity 2: Render Tasks to the Page (45 min)

Find the `renderTasks()` function (around line 53).

**Fill in the function:**

```javascript
function renderTasks() {
    // Clear the current list
    taskList.innerHTML = '';

    // Loop through each task
    tasks.forEach(function(task) {
        // Create list item
        const li = document.createElement('li');
        li.className = 'task-item';
        if (task.completed) {
            li.classList.add('completed');
        }

        // Create checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', function() {
            toggleTaskComplete(task.id);
        });

        // Create text span
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-delete';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function() {
            deleteTask(task.id);
        });

        // Put it all together
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    // Update stats
    updateStats();

    // Show/hide empty state
    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }
}
```

**Now add a task and it should appear on the page!**

---

### Activity 3: Delete Task Function (15 min)

Find the `deleteTask()` function (around line 97).

```javascript
function deleteTask(taskId) {
    // Find the index of the task
    const taskIndex = tasks.findIndex(function(task) {
        return task.id === taskId;
    });

    // Remove from array
    if (taskIndex > -1) {
        tasks.splice(taskIndex, 1);
    }

    // Re-render
    renderTasks();
}
```

**Test:** Click the delete button on a task!

---

### Activity 4: Toggle Complete Function (15 min)

Find the `toggleTaskComplete()` function (around line 111).

```javascript
function toggleTaskComplete(taskId) {
    // Find the task
    const task = tasks.find(function(t) {
        return t.id === taskId;
    });

    // Toggle completed status
    if (task) {
        task.completed = !task.completed;
    }

    // Re-render
    renderTasks();
}
```

**Test:** Click the checkbox - task should get crossed out!

---

### Activity 5: Update Stats Function (10 min)

Find the `updateStats()` function (around line 79).

```javascript
function updateStats() {
    // Count total
    const total = tasks.length;

    // Count completed
    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    // Update display
    totalTasksEl.textContent = `Total: ${total}`;
    completedTasksEl.textContent = `Completed: ${completed}`;
}
```

**Test:** Add tasks, complete some - stats should update!

---

### Week 2 Homework

- [ ] Complete all the functions above
- [ ] Test: Add 5 tasks, complete 2, delete 1
- [ ] Commit and push:
  ```bash
  git add .
  git commit -m "Added JavaScript functionality - add, delete, complete tasks"
  git push
  ```

**Bonus Challenge:**
Add a "Clear All" button that deletes all tasks at once!

---

## Week 3: Data Persistence & Polish

### Goals
- Save tasks to localStorage
- Load tasks when page opens
- Polish the UI
- Test on mobile

### What You'll Learn
- localStorage API
- JSON.stringify() and JSON.parse()
- Error handling
- Mobile responsive testing

---

### Understanding localStorage

**What is localStorage?**
- Browser storage (like a mini database)
- Stores data as strings
- Persists even after closing browser
- Limited to ~5-10MB per domain

**Basic localStorage API:**
```javascript
// Save data
localStorage.setItem('name', 'TUMO Student');

// Get data
const name = localStorage.getItem('name');

// Remove data
localStorage.removeItem('name');

// Clear all
localStorage.clear();
```

**Storing complex data (arrays, objects):**
```javascript
// Can't store arrays directly
const myArray = [1, 2, 3];

// Need to use JSON
localStorage.setItem('numbers', JSON.stringify(myArray));

// Retrieve and parse back
const retrieved = JSON.parse(localStorage.getItem('numbers'));
```

---

### Activity 1: Save Tasks Function (15 min)

Find the `saveTasks()` function (around line 126).

```javascript
function saveTasks() {
    // Convert tasks array to JSON string
    const tasksJSON = JSON.stringify(tasks);

    // Save to localStorage
    localStorage.setItem('tasks', tasksJSON);

    console.log('Tasks saved!');
}
```

**Now call `saveTasks()` after every change:**

In the form submit handler, after `tasks.push(newTask)`:
```javascript
saveTasks();  // Add this line
```

In `deleteTask()`, after `tasks.splice()`:
```javascript
saveTasks();  // Add this line
```

In `toggleTaskComplete()`, after `task.completed = !task.completed`:
```javascript
saveTasks();  // Add this line
```

---

### Activity 2: Load Tasks Function (20 min)

Find the `loadTasks()` function (around line 134).

```javascript
function loadTasks() {
    try {
        // Get from localStorage
        const tasksJSON = localStorage.getItem('tasks');

        // Check if there's data
        if (tasksJSON) {
            // Parse back to array
            tasks = JSON.parse(tasksJSON);
            console.log('Tasks loaded:', tasks.length, 'tasks');
        } else {
            // No saved tasks, start with empty array
            tasks = [];
            console.log('No saved tasks found');
        }
    } catch (error) {
        // Handle errors (e.g., corrupted data)
        console.error('Error loading tasks:', error);
        tasks = [];
    }
}
```

**Call `loadTasks()` when page loads:**

Update the DOMContentLoaded event (around line 23):
```javascript
window.addEventListener('DOMContentLoaded', () => {
    console.log('Task Manager loaded!');
    loadTasks();  // Load saved tasks
    renderTasks();  // Display them
});
```

**Test it!**
1. Add some tasks
2. Refresh the page
3. Tasks should still be there!

---

### Activity 3: Test on Mobile (15 min)

**Open Chrome DevTools:**
1. Press F12 (or right-click → Inspect)
2. Click the device toolbar icon (or press Cmd+Shift+M / Ctrl+Shift+M)
3. Select iPhone or Android device
4. Test your app!

**Things to check:**
- [ ] Tasks display correctly
- [ ] Buttons are easy to tap
- [ ] Form works
- [ ] Stats are visible
- [ ] Looks good on different screen sizes

The app should already be responsive thanks to the CSS media queries at line 206!

---

### Activity 4: Polish & Bug Fixes (30 min)

**Test these scenarios:**
1. [ ] Empty task submission (should be prevented)
2. [ ] Very long task text (200+ characters)
3. [ ] Special characters in tasks (@, #, emojis)
4. [ ] Rapid clicking "Add Task" button
5. [ ] Completing all tasks
6. [ ] Deleting all tasks

**Optional Enhancement - Prevent Rapid Submissions:**
```javascript
let isSubmitting = false;

taskForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (isSubmitting) return;  // Prevent duplicates
    isSubmitting = true;

    // ... existing code ...

    isSubmitting = false;
});
```

---

### Activity 5: Personal Customization (20 min)

Add your own touch! Ideas:

**Easy:**
- Change the empty state message
- Add emojis to task items
- Change the font

**Medium:**
- Add a "Clear Completed" button
- Add task count in the title (e.g., "My Tasks (5)")
- Change colors when hovering

**Advanced:**
- Add due dates to tasks
- Add task categories
- Add a search/filter function

---

### Week 3 Homework

- [ ] Complete localStorage functionality
- [ ] Test thoroughly on desktop and mobile
- [ ] Fix any bugs you find
- [ ] Add at least one personal feature
- [ ] Commit and push:
  ```bash
  git add .
  git commit -m "Added localStorage and polished UI"
  git push
  ```

---

## Week 4: Deploy to the World

### Goals
- Final testing and bug fixes
- Write professional README
- Deploy to Vercel
- Present your project

---

### Activity 1: Final Testing (15 min)

**Run through this checklist:**

- [ ] Add task works
- [ ] Delete task works
- [ ] Complete task works (checkbox)
- [ ] Stats update correctly
- [ ] localStorage saves and loads
- [ ] Works on mobile (use DevTools)
- [ ] No console errors (F12 → Console)
- [ ] Input validation works (can't add empty tasks)
- [ ] Empty state shows when no tasks
- [ ] Empty state hides when tasks exist

**If you find bugs, fix them!**

---

### Activity 2: Update Your README (20 min)

Make your README professional! Update the following sections in `README.md`:

**Add screenshots:**
1. Take a screenshot of your app
2. Upload to imgur.com or save in the repo
3. Add to README:
   ```markdown
   ## Screenshots

   ![Task Manager Screenshot](./screenshot.png)
   ```

**Update the features section:**
List your custom features if you added any!

**Add a "What I Learned" section:**
```markdown
## What I Learned

- DOM manipulation and event handling
- Working with localStorage and JSON
- Responsive web design
- Git version control and deployment
- [Your other learnings]
```

**Add your information:**
- Your name
- Link to live demo (you'll add this after deployment)
- GitHub repository link

---

### Activity 3: Deploy to Vercel (30 min)

**Method 1: Vercel Website (Easiest)**

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → **Sign up with GitHub**
3. Authorize Vercel to access your GitHub
4. Click "New Project"
5. Find your `tumo-task-manager` repository
6. Click "Import"
7. Leave all settings as default
8. Click "Deploy"
9. Wait 30-60 seconds
10. Get your live URL!
**Method 2: Vercel CLI (Alternative)**

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to your project
cd /path/to/dev-tumo-task-manager

# Deploy
vercel

# Follow the prompts
# - Login/Sign up
# - Link to existing project or create new
# - Confirm settings
# - Deploy!
```

**Update README with your live URL:**
```markdown
## Live Demo

[View Live App](https://your-app-name.vercel.app)
```

Commit and push:
```bash
git add README.md
git commit -m "Added live demo URL"
git push
```

---

### Activity 4: Prepare Your Presentation (20 min)

You'll present your project! Prepare:

**1. Demo (1-2 min)**
- Open your live Vercel URL
- Add a task
- Complete a task
- Delete a task
- Show your custom features

**2. Technical Highlight (1 min)**
Talk about one challenge you solved:
- "The hardest part was understanding localStorage..."
- "I learned how to use array methods like filter()..."
- "I fixed a bug where..."

**3. What Makes Yours Unique (1 min)**
- Custom features you added
- Design choices you made
- Personal touches

**Practice your presentation!**

---

### Activity 5: Student Presentations (35 min)

**Presentation Template:**

```
Hi, I'm [Name] and this is my Task Manager.

[DEMO - 1-2 min]
Here's my live app: [URL]
Let me show you...
- Adding a task
- Completing a task
- Deleting a task
- [Your custom feature]

[TECHNICAL - 1 min]
The biggest challenge I faced was [challenge].
I solved it by [solution].

[PERSONAL - 1 min]
What makes my app unique is [feature/design/customization].

Thanks! Here's my GitHub: [URL]
```

---

### Week 4 Final Checklist

- [ ] All functionality works
- [ ] No bugs or console errors
- [ ] Professional README
- [ ] Deployed to Vercel
- [ ] Live URL works
- [ ] Presentation prepared
- [ ] Final commit pushed to GitHub

---

## You Did It!

Congratulations! You now have:
- A fully functional web application
- Code on GitHub (portfolio piece!)
- A live website on the internet
- Real development experience
- Skills to build more projects

---

## What's Next?

### Extend Your Project
- Add due dates and priorities
- Add task categories/tags
- Add dark mode
- Add user accounts (backend)
- Add task sharing

### Learn More
- Learn React (same concepts, more power!)
- Build a portfolio website
- Build a weather app
- Build a game
- Learn backend (Node.js, databases)

### Keep Growing
- Contribute to open source
- Join hackathons
- Build projects for your portfolio
- Help others learn to code

---

## Resources for Continued Learning

**Free Courses:**
- [freeCodeCamp.org](https://www.freecodecamp.org/)
- [JavaScript30.com](https://javascript30.com/)
- [The Odin Project](https://www.theodinproject.com/)

**Practice Projects:**
- [Frontend Mentor](https://www.frontendmentor.io/)
- [100 Days CSS Challenge](https://100dayscss.com/)
- [JavaScript Quiz App](https://www.freecodecamp.org/news/how-to-build-a-quiz-app-using-javascript/)

**Reference:**
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript.info](https://javascript.info/)
- [CSS-Tricks](https://css-tricks.com/)

---

**TUMO Web Development Club**
*You didn't just learn to code - you built something real.*
Keep building. Keep learning. Keep creating.
