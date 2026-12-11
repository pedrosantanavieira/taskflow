const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasksAdvanced")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasksAdvanced", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";
    
    const filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "pending") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    emptyMessage.style.display = filteredTasks.length === 0 ? "block" : "none";

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        const textSpan = document.createElement("span");
        textSpan.className = "task-text";
        textSpan.textContent = task.name;
        
        textSpan.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        const btnGroup = document.createElement("div");
        btnGroup.className = "btn-group";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Editar";
        editBtn.className = "btn-action";
        editBtn.style.backgroundColor = "#4299e1";
        
        editBtn.addEventListener("click", function() {
            const novoNome = prompt("Edite o nome da tarefa:", task.name);
            if (novoNome !== null && novoNome.trim() !== "") {
                task.name = novoNome.trim();
                saveTasks();
                renderTasks();
            }
        });

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Excluir";
        removeBtn.className = "btn-action btn-remove";
        
        removeBtn.addEventListener("click", function() {
            tasks = tasks.filter(function(t) { return t.id !== task.id; });
            saveTasks();
            renderTasks();
        });

        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(removeBtn);

        li.appendChild(textSpan);
        li.appendChild(btnGroup);
        taskList.appendChild(li);
    });
}

function addTask() {
    const name = taskInput.value.trim();
    if (name === "") {
        alert("Digite uma tarefa válida.");
        return;
    }

    const newTask = {
        id: Date.now(),
        name: name,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

filterBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
        filterBtns.forEach(function(b) { b.classList.remove("active"); });
        btn.classList.add("active");
        currentFilter = btn.getAttribute("data-filter");
        renderTasks();
    });
});

renderTasks();
