export function createTodo(text) {
  const title = text.trim();
  if (!title) {
    throw new Error('Todo text is required');
  }

  return {
    id: crypto.randomUUID(),
    title,
    completed: false
  };
}

export function toggleTodo(todo) {
  return {
    ...todo,
    completed: !todo.completed
  };
}
