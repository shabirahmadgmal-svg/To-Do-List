// Select DOM Elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

// State Variables
let saved = localStorage.getItem('todos');
let todos = saved ? JSON.parse(saved) : [];
let editIndex = null; // Yeh track karega ke hum filhal kis index ko edit kar rahe hain

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Render UI from state array
function render() {
    list.innerHTML = '';

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        if (todo.completed) {
            li.classList.add('completed');
        }

        // Checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = !!todo.completed;
        checkbox.addEventListener('change', () => {
            todo.completed = checkbox.checked;
            if (todo.completed) {
                li.classList.add('completed');
            } else {
                li.classList.remove('completed');
            }
            saveTodos();
        });

        // Text Span
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text;

        // Actions Wrapper
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'actions';

        // Edit Button (Ab icon ke sath)
        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit';
        editBtn.addEventListener('click', () => {
            // Text ko main input me dalna
            input.value = todo.text;
            input.focus();
            
            // Edit mode active karna
            editIndex = index;
            addBtn.textContent = "Update";
            addBtn.classList.add('edit-mode');
        });

        // Delete Button
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
        delBtn.addEventListener('click', () => {
            // Delete animation trigger karna before removing element
            li.style.animation = 'fadeOut 0.2s ease forwards';
            li.addEventListener('animationend', () => {
                todos.splice(index, 1);
                // Agar edit karte waqt chalte chalte hi delete kar diya jaye
                if (editIndex === index) {
                    resetInputMode();
                } else if (editIndex > index) {
                    editIndex--; // Shift index safety check
                }
                render();
                saveTodos();
            });
        });

        // Hierarchy assembly
        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(delBtn);
        
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(actionsDiv);
        
        list.appendChild(li);
    });
}

// Function to handle both Add and Update Actions
function handleTodoAction() {
    const text = input.value.trim();
    if (!text) return;

    if (editIndex !== null) {
        // Agar editIndex null nahi hai, iska matlab edit chal raha hai
        todos[editIndex].text = text;
        resetInputMode();
    } else {
        // Naya todo item create ho raha hai
        todos.push({ text: text, completed: false });
    }

    input.value = '';
    render();
    saveTodos();
}

// Reset functions when edit finishes
function resetInputMode() {
    editIndex = null;
    addBtn.textContent = "Add";
    addBtn.classList.remove('edit-mode');
}

// Event Listeners
addBtn.addEventListener('click', handleTodoAction);
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleTodoAction();
    }
});

// Initial Render
render();