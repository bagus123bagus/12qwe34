// ============ VARIABLES ============
let tasks = [];
let isDarkMode = false;

// ============ DOM ELEMENTS ============
const themeBtn = document.getElementById('themeBtn');
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const activeTasksEl = document.getElementById('activeTasks');
const historyTasksEl = document.getElementById('historyTasks');
const activeCountEl = document.getElementById('activeCount');
const historyCountEl = document.getElementById('historyCount');

// ============ LOAD DATA ============
function loadData() {
    const savedTasks = localStorage.getItem('tasks');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    
    if (savedTheme === 'dark') {
        isDarkMode = true;
        document.body.classList.add('dark');
        themeBtn.textContent = '☀️ Light Mode';
    }
    
    console.log('Loaded:', tasks.length, 'tasks');
}

// ============ SAVE DATA ============
function saveData() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

// ============ THEME TOGGLE ============
themeBtn.addEventListener('click', function() {
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        document.body.classList.add('dark');
        themeBtn.textContent = '☀️ Light Mode';
    } else {
        document.body.classList.remove('dark');
        themeBtn.textContent = '🌙 Dark Mode';
    }
    
    saveData();
    alert('Theme changed!');
});

// ============ DATE INPUT ============
const today = new Date();
dateInput.min = today.toISOString().split('T')[0];
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
dateInput.value = tomorrow.toISOString().split('T')[0];

// ============ ADD TASK ============
addBtn.addEventListener('click', function() {
    const title = taskInput.value.trim();
    const deadline = dateInput.value;
    
    if (!title) {
        alert('Please enter task title!');
        return;
    }
    
    if (!deadline) {
        alert('Please select deadline!');
        return;
    }
    
    // Create task object
    const task = {
        id: Date.now().toString(),
        title: title,
        deadline: deadline,
        createdAt: new Date().toISOString()
    };
    
    // Add to array
    tasks.push(task);
    
    // Save to localStorage
    saveData();
    
    // Clear input
    taskInput.value = '';
    
    // Update display
    renderTasks();
    
    // Show message
    alert('Task added successfully!');
    console.log('Added task:', task);
});

// ============ RENDER TASKS ============
function renderTasks() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let activeCount = 0;
    let historyCount = 0;
    
    // Clear containers
    activeTasksEl.innerHTML = '';
    historyTasksEl.innerHTML = '';
    
    // Sort tasks by deadline
    tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    
    // Render each task
    tasks.forEach(task => {
        const taskDate = new Date(task.deadline);
        taskDate.setHours(0, 0, 0, 0);
        
        const isHistory = taskDate < today;
        
        const taskEl = document.createElement('div');
        taskEl.className = `task-item ${isHistory ? 'history' : ''}`;
        taskEl.innerHTML = `
            <div>
                <div class="task-title">${task.title}</div>
                <div class="task-date">Due: ${formatDate(task.deadline)}</div>
            </div>
        `;
        
        if (isHistory) {
            historyTasksEl.appendChild(taskEl);
            historyCount++;
        } else {
            activeTasksEl.appendChild(taskEl);
            activeCount++;
        }
    });
    
    // Show empty messages
    if (activeCount === 0) {
        activeTasksEl.innerHTML = '<div class="empty-message">No active tasks</div>';
    }
    
    if (historyCount === 0) {
        historyTasksEl.innerHTML = '<div class="empty-message">No task history</div>';
    }
    
    // Update counters
    activeCountEl.textContent = activeCount;
    historyCountEl.textContent = historyCount;
    
    console.log('Rendered:', activeCount, 'active,', historyCount, 'history');
}

// ============ HELPER FUNCTIONS ============
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

// ============ INITIALIZE ============
function init() {
    console.log('App starting...');
    loadData();
    renderTasks();
    console.log('App ready!');
}

// Start the app
init();