import { addTodo, deleteTodo, updateTodo, getTodo } from "./crud.js";
import { createTodoElement } from "./todos.js";
import { showMessage } from "./ui-changer.js";

const formCreate = document.getElementById("form-create");
const formEdit = document.getElementById("form-edit");
const listGroupTodo = document.getElementById("list-group-todo");

let todos = JSON.parse(localStorage.getItem("list")) || [];
let editId = null;

function saveTodos() {
  localStorage.setItem("list", JSON.stringify(todos));
}

function renderTodos() {
  listGroupTodo.innerHTML = "";
  todos.forEach((todo) => {
    const li = createTodoElement(todo);
    listGroupTodo.appendChild(li);
  });
}
renderTodos();

// Create todo
formCreate.addEventListener("submit", (e) => {
  e.preventDefault();
  const todoText = formCreate["input-create"].value.trim();

  if (!todoText.length) {
    showMessage("message-create", "Please enter some todo...");
    return;
  }

  const newTodo = { id: Date.now(), text: todoText };
  todos = addTodo(todos, newTodo);
  saveTodos();
  renderTodos();
  formCreate.reset();
});

// Edit or Delete
listGroupTodo.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  const id = Number(li.dataset.id);

  if (e.target.classList.contains("delete-btn")) {
    todos = deleteTodo(todos, id);
    saveTodos();
    renderTodos();
  }

  if (e.target.classList.contains("edit-btn")) {
    const todo = getTodo(todos, id);
    formEdit.classList.remove("hidden");
    formEdit["input-edit"].value = todo.text;
    editId = id;
  }
});

// Save edited todo
formEdit.addEventListener("submit", (e) => {
  e.preventDefault();
  const newText = formEdit["input-edit"].value.trim();
  if (!newText) return;

  const updated = { id: editId, text: newText };
  todos = updateTodo(todos, editId, updated);
  saveTodos();
  renderTodos();
  formEdit.classList.add("hidden");
  formEdit.reset();
});

