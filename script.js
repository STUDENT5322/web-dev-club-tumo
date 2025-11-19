// ========================================
// TUMO TASK MANAGER - STARTER TEMPLATE
// Students will fill in the JavaScript functionality!
// ========================================

// Get references to HTML elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const totalTasksEl = document.getElementById('total-tasks');
const completedTasksEl = document.getElementById('completed-tasks');

// Array to store all tasks
let tasks = [];

// ========================================
// WEEK 1: STARTER CODE (Already provided)
// Students will learn how this works!
// ========================================

// Load tasks from localStorage when page loads
window.addEventListener('DOMContentLoaded', () => {
    console.log('Task Manager loaded!');
    // Week 3: We'll add localStorage loading here
    renderTasks();
});

// ========================================
// WEEK 2: EVENT LISTENERS
// Students will add these functions!
// ========================================

// Listen for form submission (when user clicks "Add Task")
taskForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent page refresh

    // TODO: Week 2 - Students will write code here to:
    // 1. Get the task text from the input
    // 2. Create a new task object
    // 3. Add it to the tasks array
    // 4. Clear the input field
    // 5. Call renderTasks() to update the display

    console.log('Add task button clicked!');
});

// ========================================
// WEEK 2: RENDERING TASKS
// Students will complete this function!
// ========================================

function renderTasks() {
    // Clear the current task list
    taskList.innerHTML = '';

    // TODO: Week 2 - Students will write code here to:
    // 1. Loop through each task in the tasks array
    // 2. Create HTML elements for each task (li, checkbox, text, delete button)
    // 3. Add event listeners to checkboxes and delete buttons
    // 4. Append the task to the taskList

    // Update stats
    updateStats();

    // Show/hide empty state
    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }
}

// ========================================
// WEEK 2: UPDATE STATS
// Students will complete this function!
// ========================================

function updateStats() {
    // TODO: Week 2 - Students will write code here to:
    // 1. Count total tasks
    // 2. Count completed tasks
    // 3. Update the display

    const total = tasks.length;
    const completed = 0; // Students will calculate this

    totalTasksEl.textContent = `Total: ${total}`;
    completedTasksEl.textContent = `Completed: ${completed}`;
}

// ========================================
// WEEK 2: DELETE TASK
// Students will create this function!
// ========================================

function deleteTask(taskId) {
    // TODO: Week 2 - Students will write code here to:
    // 1. Remove the task from the tasks array
    // 2. Call renderTasks() to update the display
    // 3. (Week 3) Save to localStorage

    console.log('Delete task:', taskId);
}

// ========================================
// WEEK 2: TOGGLE TASK COMPLETE
// Students will create this function!
// ========================================

function toggleTaskComplete(taskId) {
    // TODO: Week 2 - Students will write code here to:
    // 1. Find the task in the tasks array
    // 2. Toggle its completed status
    // 3. Call renderTasks() to update the display
    // 4. (Week 3) Save to localStorage

    console.log('Toggle task:', taskId);
}

// ========================================
// WEEK 3: LOCAL STORAGE FUNCTIONS
// Students will create these functions!
// ========================================

function saveTasks() {
    // TODO: Week 3 - Students will write code here to:
    // 1. Convert tasks array to JSON
    // 2. Save to localStorage

    console.log('Saving tasks...');
}

function loadTasks() {
    // TODO: Week 3 - Students will write code here to:
    // 1. Get tasks from localStorage
    // 2. Parse JSON back to array
    // 3. Update the tasks variable
    // 4. Call renderTasks()

    console.log('Loading tasks...');
}

// ========================================
// HELPER FUNCTIONS (Already provided)
// ========================================

// Generate a unique ID for each task
function generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

// ========================================
// BONUS CHALLENGES (Week 3-4)
// For students who finish early!
// ========================================

/*
 * Challenge 1: Add due dates to tasks
 * Challenge 2: Add task categories/tags
 * Challenge 3: Add a "clear completed" button
 * Challenge 4: Add task editing functionality
 * Challenge 5: Add filter buttons (all/active/completed)
 * Challenge 6: Add task priority levels
 * Challenge 7: Add dark mode toggle
 * Challenge 8: Add task search functionality
 */

// Students: Add your bonus features below!
