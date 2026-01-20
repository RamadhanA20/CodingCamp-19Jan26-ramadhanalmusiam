const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskTable = document.getElementById("taskTable");
const deleteAllBtn = document.getElementById("deleteAllBtn");

let tasks = [];

function renderTasks() {
  taskTable.innerHTML = "";

  if (tasks.length === 0) {
    taskTable.innerHTML = `
      <tr>
        <td colspan="4" class="empty">No task found</td>
      </tr>
    `;
    return;
  }

  tasks.forEach((task, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="${task.done ? "done" : ""}">${task.name}</td>
      <td>${task.date}</td>
      <td>${task.done ? "Done" : "Pending"}</td>
      <td>
        <button class="action-btn" onclick="toggleTask(${index})">✔</button>
        <button class="action-btn" onclick="deleteTask(${index})">✖</button>
      </td>
    `;

    taskTable.appendChild(row);
  });
}

addBtn.addEventListener("click", () => {
  if (taskInput.value === "" || dateInput.value === "") return;

  tasks.push({
    name: taskInput.value,
    date: dateInput.value,
    done: false
  });

  taskInput.value = "";
  dateInput.value = "";

  renderTasks();
});

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

deleteAllBtn.addEventListener("click", () => {
  tasks = [];
  renderTasks();
});
