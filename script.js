const addBtn = document.getElementById('addBtn');
const taskContainer = document.getElementById('taskContainer');
const taskInput = document.getElementById('1');

// 1. Load saved tasks from localStorage (or start with an empty array)
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Helper function to save the current tasks array to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// 2. Function to create and display a single task on the page
function renderTask(task) {
  const newBox = document.createElement('div');
  newBox.classList.add('task-box');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;

  const textSpan = document.createElement('span');
  textSpan.textContent = task.text;
  if (task.completed) {
    textSpan.classList.add('completed');
  }

  // Double-click the task text to edit it
  textSpan.addEventListener('dblclick', () => {
    const newText = prompt('Edit your task:', task.text);
    if (newText !== null && newText.trim() !== '') {
      task.text = newText.trim();
      textSpan.textContent = task.text;
      saveTasks();
    }
  });

  // Toggle completed state and save
  checkbox.addEventListener('change', () => {
    task.completed = checkbox.checked;
    textSpan.classList.toggle('completed');
    saveTasks();
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');

  // Remove from array, save, and remove from page
  deleteBtn.addEventListener('click', () => {
    tasks = tasks.filter(t => t !== task);
    saveTasks();
    newBox.remove();
  });

  newBox.appendChild(checkbox);
  newBox.appendChild(textSpan);
  newBox.appendChild(deleteBtn);
  taskContainer.appendChild(newBox);
}

// 3. Render all saved tasks as soon as the page loads
tasks.forEach(renderTask);

// 4. Add a new task on button click
addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const newTask = {
    text: taskText,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTask(newTask);

  taskInput.value = '';
});

// 5. Allow adding a task by pressing Enter key
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault(); // Stops the <form> from refreshing the page
    addBtn.click();     // Triggers your existing Add Task logic
  }
});

particlesJS("particles-js", {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: "#90ee90" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 2, random: true }, // Small, sharp dots
    line_linked: {
      enable: true,
      distance: 150,
      color: "#90ee90",
      opacity: 0.25,
      width: 1
    },
    move: {
      enable: true,
      speed: 1.5,
      out_mode: "out"
    }
  },
  retina_detect: true
});
