const STORAGE_KEY = "esen-todo-list-v1";
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const remainingCount = document.getElementById("remaining-count");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let currentFilter = "all";

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

function render() {
  const filtered = todos.filter((todo) => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  list.innerHTML = "";
  filtered.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;
    span.addEventListener("click", () => {
      todo.completed = !todo.completed;
      saveAndRender();
    });

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.textContent = "Modifier";
    editBtn.addEventListener("click", () => {
      const updated = prompt("Modifier la tâche :", todo.text);
      if (updated !== null && updated.trim() !== "") {
        todo.text = updated.trim();
        saveAndRender();
      }
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-delete";
    delBtn.textContent = "Suppr.";
    delBtn.addEventListener("click", () => {
      todos = todos.filter((item) => item.id !== todo.id);
      saveAndRender();
    });

    actions.append(editBtn, delBtn);
    li.append(span, actions);
    list.appendChild(li);
  });

  const left = todos.filter((t) => !t.completed).length;
  remainingCount.textContent = `${left} tâche${left > 1 ? "s" : ""} restante${left > 1 ? "s" : ""}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ id: Date.now(), text, completed: false });
  input.value = "";
  saveAndRender();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});

render();
