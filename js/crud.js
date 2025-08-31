// Get todo
export function getTodo(array, id) {
  return array.find((todo) => todo.id === id);
}

// Add todo
export function addTodo(array, newTodo) {
  return [...array, newTodo];
}

// Delete todo
export function deleteTodo(array, id) {
  return array.filter((todo) => todo.id !== id);
}

// Update todo
export function updateTodo(array, id, updateTodo) {
  return array.map((todo) => (todo.id === id ? updateTodo : todo));
}

