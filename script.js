const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = [];
let currentFilter = "all";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  try {
    const stored = localStorage.getItem("todos");
    todos = stored ? JSON.parse(stored) : [];
  } catch {
    todos = [];
  }
}

function updateCount() {
  const activeCount = todos.filter((t) => !t.completed).length;
  todoCount.textContent = `${activeCount} 条待办`;
}

function createTodoElement(todo) {
  const li = document.createElement("li");
  li.className = "todo-item";
  if (todo.completed) li.classList.add("completed");
  li.dataset.id = todo.id;

  const check = document.createElement("button");
  check.type = "button";
  check.className = "todo-check";
  check.innerHTML = '<span class="todo-check-inner"></span>';
  check.addEventListener("click", () => toggleTodo(todo.id));

  const text = document.createElement("span");
  text.className = "todo-text";
  text.textContent = todo.text;

  const actions = document.createElement("div");
  actions.className = "todo-actions";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "icon-btn delete";
  deleteBtn.title = "删除";
  deleteBtn.textContent = "✕";
  deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

  actions.appendChild(deleteBtn);

  li.appendChild(check);
  li.appendChild(text);
  li.appendChild(actions);

  return li;
}

function renderTodos() {
  todoList.innerHTML = "";
  let filtered = todos;

  if (currentFilter === "active") {
    filtered = todos.filter((t) => !t.completed);
  } else if (currentFilter === "completed") {
    filtered = todos.filter((t) => t.completed);
  }

  filtered.forEach((todo) => {
    const el = createTodoElement(todo);
    todoList.appendChild(el);
  });

  updateCount();
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  todos.unshift({
    id: Date.now().toString(),
    text: trimmed,
    completed: false,
  });

  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  renderTodos();
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = "";
  todoInput.focus();
});

clearCompletedBtn.addEventListener("click", clearCompleted);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter || "all";
    renderTodos();
  });
});

loadTodos();
renderTodos();

