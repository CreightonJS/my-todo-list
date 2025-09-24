document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    // Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    renderTasks();

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const text = input.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            input.value = '';
            saveAndRender();
        }
    });

    list.addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-btn')) {
            const idx = e.target.parentElement.dataset.index;
            tasks.splice(idx, 1);
            saveAndRender();
        } else if (e.target.classList.contains('todo-text')) {
            const idx = e.target.parentElement.dataset.index;
            tasks[idx].completed = !tasks[idx].completed;
            saveAndRender();
        }
    });

    function renderTasks() {
        list.innerHTML = '';
        tasks.forEach((task, idx) => {
            const li = document.createElement('li');
            li.className = 'todo-item';
            li.dataset.index = idx;
            li.innerHTML = `
                <span class="todo-text${task.completed ? ' completed' : ''}">${task.text}</span>
                <button class="delete-btn" title="Delete">&times;</button>
            `;
            list.appendChild(li);
        });
    }

    function saveAndRender() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }
});
