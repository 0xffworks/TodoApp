import { createTodo, toggleTodo } from './todo.js';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

/** @type {Array<{id:string,title:string,completed:boolean}>} */
let todos = [];

function render() {
  list.innerHTML = '';

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = 'todo-item';

    const label = document.createElement('label');
    label.className = todo.completed ? 'completed' : '';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => {
      todos = todos.map((candidate) =>
        candidate.id === todo.id ? toggleTodo(candidate) : candidate
      );
      render();
    });

    const text = document.createElement('span');
    text.textContent = todo.title;

    label.append(checkbox, text);
    item.append(label);
    list.append(item);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  try {
    const todo = createTodo(input.value);
    todos = [todo, ...todos];
    input.value = '';
    render();
  } catch {
    input.focus();
  }
});
