const listEl = document.getElementById('todo-list');
const inputEl = document.getElementById('task-input');
const errorEl = document.getElementById('error-msg');
const searchEl = document.getElementById('search-input');
const saveBtn = document.getElementById('save-btn');

let allTodos = [];

async function fetchTodos() {
  const res = await fetch('/todos');
  allTodos = await res.json();
  applyFilter();
}

function applyFilter() {
  const query = searchEl.value.trim().toLowerCase();
  const filtered = query
    ? allTodos.filter(t => t.task.toLowerCase().includes(query))
    : allTodos;
  renderTodos(filtered, query);
}

function renderTodos(todos, query = '') {
  errorEl.textContent = '';

  if (allTodos.length === 0) {
    listEl.innerHTML = '<div class="empty-state">// no tasks — you\'re all caught up</div>';
    return;
  }

  if (todos.length === 0) {
    listEl.innerHTML = `<div class="no-match">// no matches for "${escapeHtml(query)}"</div>`;
    return;
  }

  listEl.innerHTML = todos.map(todo => `
    <div class="todo-row ${todo.done ? 'done' : ''}" data-id="${todo.id}">
      <span class="checkbox" data-action="toggle">${todo.done ? '[x]' : '[ ]'}</span>
      <span class="task-text">${escapeHtml(todo.task)}</span>
      <button class="delete-btn" data-action="delete">rm</button>
    </div>
  `).join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

async function addTodo(task) {
  const res = await fetch('/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task })
  });

  if (!res.ok) {
    const data = await res.json();
    errorEl.textContent = `error: ${data.error}`;
    return;
  }

  fetchTodos();
}

async function toggleTodo(id, done) {
  await fetch(`/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done: !done })
  });
  fetchTodos();
}

async function deleteTodo(id) {
  await fetch(`/todos/${id}`, { method: 'DELETE' });
  fetchTodos();
}

function submitTask() {
  const value = inputEl.value.trim();
  if (value === '') return;
  addTodo(value);
  inputEl.value = '';
  inputEl.focus();
}

inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    submitTask();
  }
});

saveBtn.addEventListener('click', submitTask);

searchEl.addEventListener('input', applyFilter);

listEl.addEventListener('click', (e) => {
  const row = e.target.closest('.todo-row');
  if (!row) return;
  const id = Number(row.dataset.id);
  const action = e.target.dataset.action;

  if (action === 'toggle') {
    const isDone = row.classList.contains('done');
    toggleTodo(id, isDone);
  } else if (action === 'delete') {
    deleteTodo(id);
  }
});

fetchTodos();