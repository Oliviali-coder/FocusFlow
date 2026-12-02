const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const totalCount = document.querySelector("#total-count");
const remainingCount = document.querySelector("#remaining-count");
const emptyState = document.querySelector("#empty-state");
const formMessage = document.querySelector("#form-message");

let tasks = [];
let nextTaskId = 1;

function renderTasks() {
  taskList.replaceChildren();

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-complete" : ""}`;
    item.dataset.taskId = String(task.id);

    const toggleButton = document.createElement("button");
    toggleButton.className = "task-toggle";
    toggleButton.type = "button";
    toggleButton.setAttribute("aria-pressed", String(task.completed));
    toggleButton.setAttribute(
      "aria-label",
      task.completed ? `將「${task.text}」恢復為未完成` : `完成「${task.text}」`
    );

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "刪除";
    deleteButton.setAttribute("aria-label", `刪除「${task.text}」`);

    item.append(toggleButton, text, deleteButton);
    taskList.append(item);
  });

  totalCount.textContent = String(tasks.length);
  remainingCount.textContent = String(tasks.filter((task) => !task.completed).length);
  emptyState.hidden = tasks.length > 0;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();

  if (!text) {
    formMessage.textContent = "請輸入待辦事項後再新增。";
    taskInput.focus();
    return;
  }

  tasks.push({ id: nextTaskId, text, completed: false });
  nextTaskId += 1;
  taskInput.value = "";
  formMessage.textContent = "";
  renderTasks();
  taskInput.focus();
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  const item = button && button.closest(".task-item");

  if (!button || !item) {
    return;
  }

  const taskId = Number(item.dataset.taskId);

  if (button.classList.contains("task-toggle")) {
    const task = tasks.find((currentTask) => currentTask.id === taskId);
    task.completed = !task.completed;
  } else if (button.classList.contains("delete-button")) {
    tasks = tasks.filter((task) => task.id !== taskId);
  }

  renderTasks();
});

taskInput.addEventListener("input", () => {
  if (formMessage.textContent) {
    formMessage.textContent = "";
  }
});

renderTasks();
