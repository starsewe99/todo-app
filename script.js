// LocalStorage keys
const ACTIVE_KEY = "activeTasks";
const COMPLETED_KEY = "completedTasks";

// When open page load tasks
window.onload = function() {
  loadTasks();
  document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Submit") addTask();
  });
};

// add new tasks
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();
  if (task === "") return;

  let activeTasks = getTasks(ACTIVE_KEY);
  activeTasks.push(task);
  saveTasks(ACTIVE_KEY, activeTasks);

  input.value = "";
  loadTasks();
}

// Complete Task function
function completeTask(index) {
  let activeTasks = getTasks(ACTIVE_KEY);
  let completedTasks = getTasks(COMPLETED_KEY);

  completedTasks.push(activeTasks[index]);
  activeTasks.splice(index, 1);

  saveTasks(ACTIVE_KEY, activeTasks);
  saveTasks(COMPLETED_KEY, completedTasks);

  loadTasks();
}

// Delete Task Function
function deleteTask(index, key) {
  let tasks = getTasks(key);
  tasks.splice(index, 1);
  saveTasks(key, tasks);
  loadTasks();
}

//retrieval from completed tasks to active tasks 
function undoTask(index) {
  let completedTasks = getTasks(COMPLETED_KEY);
  let activeTasks = getTasks(ACTIVE_KEY);

  activeTasks.push(completedTasks[index]);
  completedTasks.splice(index, 1);

  saveTasks(ACTIVE_KEY, activeTasks);
  saveTasks(COMPLETED_KEY, completedTasks);

  loadTasks();
}

// Clear All Completed Tasks
function clearCompleted() {
  saveTasks(COMPLETED_KEY, []);
  loadTasks();
}

// take tasks from localStorage
function getTasks(key) {
  let tasks = localStorage.getItem(key);
  return tasks ? JSON.parse(tasks) : [];
}

// save tasks to the localStorage 
function saveTasks(key, tasks) {
  localStorage.setItem(key, JSON.stringify(tasks));
}

// load Tasks to the Pagea
function loadTasks() {
  let activeTasks = getTasks(ACTIVE_KEY);
  let completedTasks = getTasks(COMPLETED_KEY);

  let activeList = document.getElementById("activeTasks");
  let completedList = document.getElementById("completedTasks");

  activeList.innerHTML = "";
  completedList.innerHTML = "";

  activeTasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${task}
      <div class="actions">
        <button class="btn-complete" onclick="completeTask(${index})">Complete</button>
        <button class="btn-delete" onclick="deleteTask(${index}, '${ACTIVE_KEY}')">Delete</button>
      </div>
    `;
    activeList.appendChild(li);
  });

  completedTasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${task}
      <div class="actions">
        <button class="btn-undo" onclick="undoTask(${index})">Retrieve</button>
        <button class="btn-delete" onclick="deleteTask(${index}, '${COMPLETED_KEY}')">Delete</button>
      </div>
    `;
    completedList.appendChild(li);
  });
}


























