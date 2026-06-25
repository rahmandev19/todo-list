const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const clearCompletedButton = document.getElementById('clear-completed');
const statusText = document.getElementById('status-text');
const thankYouText = document.getElementById('thank-you');

let todos = [];
let thankYouTimeout = null;

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
  const saved = localStorage.getItem('todos');
  todos = saved ? JSON.parse(saved) : [];
}

function updateStatus() {
  const total = todos.length;
  const remaining = todos.filter(todo => !todo.completed).length;
  statusText.textContent = total === 0
    ? 'No tasks yet'
    : `${remaining} of ${total} task${total === 1 ? '' : 's'} remaining`;
}

function createTodoItem(todo) {
  const listItem = document.createElement('li');
  listItem.className = 'todo-item';
  if (todo.completed) listItem.classList.add('completed');

  const itemLeft = document.createElement('div');
  itemLeft.className = 'item-left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;
  checkbox.id = `todo-${todo.id}`;

  const label = document.createElement('label');
  label.htmlFor = checkbox.id;
  label.textContent = todo.text;

  checkbox.addEventListener('change', () => {
    todo.completed = checkbox.checked;
    listItem.classList.toggle('completed', todo.completed);
    saveTodos();
    updateStatus();
  });

  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.className = 'remove';
  removeButton.textContent = 'Remove';
  removeButton.addEventListener('click', () => {
    todos = todos.filter(item => item.id !== todo.id);
    saveTodos();
    renderTodos();
  });

  itemLeft.appendChild(checkbox);
  itemLeft.appendChild(label);
  listItem.appendChild(itemLeft);
  listItem.appendChild(removeButton);

  return listItem;
}

function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach(todo => todoList.appendChild(createTodoItem(todo)));
  updateStatus();
}

function showThankYou(message) {
  clearTimeout(thankYouTimeout);
  thankYouText.textContent = message;
  thankYouText.classList.add('visible');
  thankYouTimeout = setTimeout(() => {
    thankYouText.classList.remove('visible');
  }, 3000);
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  todos.unshift({
    id: Date.now(),
    text: trimmed,
    completed: false,
  });

  saveTodos();
  renderTodos();
}

todoForm.addEventListener('submit', event => {
  event.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = '';
  todoInput.focus();
});

clearCompletedButton.addEventListener('click', () => {
  const completedCount = todos.filter(todo => todo.completed).length;
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
  renderTodos();

  if (completedCount > 0) {
    showThankYou('Thank you! Completed tasks cleared.');
  } else {
    showThankYou('No completed tasks to clear.');
  }
});

window.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  renderTodos();
});
