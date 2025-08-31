export function createTodoElement(todo) {
  const li = document.createElement("li");
  li.className = "flex justify-between items-center bg-white p-3 rounded-md shadow";
  li.dataset.id = todo.id;

  const span = document.createElement("span");
  span.textContent = todo.text;

  const div = document.createElement("div");
  div.className = "flex gap-2";

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.className = "text-blue-500 hover:text-blue-700 edit-btn";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.className = "text-red-500 hover:text-red-700 delete-btn";

  div.appendChild(editBtn);
  div.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(div);

  return li;
}
