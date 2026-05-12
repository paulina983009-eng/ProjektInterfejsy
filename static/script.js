let tasks = [];
let filter = "all";

// 🔄 start aplikacji
window.onload = function () {
    loadTasks();
    renderTasks();
};

// ➕ DODAWANIE ZADANIA
function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;

    let priorityEl = document.getElementById("prioritySelect");
    let dateEl = document.getElementById("taskDate");

    let priority = priorityEl ? priorityEl.value : "low";
    let date = dateEl ? dateEl.value : "";

    if (taskText.trim() === "") return;

    let task = {
        text: taskText,
        done: false,
        priority: priority,
        date: date
    };

    tasks.push(task);
    saveTasks();
    renderTasks();

    input.value = "";
}

// ✔ TOGGLE (zrobione / niezrobione)
function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
    renderTasks();
}

// 🗑 USUWANIE
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// ✏️ EDYCJA
function editTask(index) {
    let newText = prompt("Edytuj zadanie:", tasks[index].text);

    if (newText === null || newText.trim() === "") return;

    tasks[index].text = newText;
    saveTasks();
    renderTasks();
}

// 🔍 FILTRY
function setFilter(type) {
    filter = type;
    renderTasks();
}

// 🌙 DARK MODE
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// 📋 RENDER LISTY
function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {

        // 🔍 FILTRY
        if (filter === "active" && task.done) return;
        if (filter === "done" && !task.done) return;

        let li = document.createElement("li");

        // ✔ klik całego elementu = toggle
        li.onclick = function () {
            toggleTask(index);
        };

        // 📝 TEKST
        let span = document.createElement("span");
        span.textContent = task.text;

        if (task.done) {
            span.style.textDecoration = "line-through";
            span.style.opacity = "0.5";
        }

        li.appendChild(span);

        // 🎯 PRIORYTET
        if (task.priority === "high") {
            li.style.borderLeft = "5px solid red";
        } else if (task.priority === "medium") {
            li.style.borderLeft = "5px solid orange";
        } else {
            li.style.borderLeft = "5px solid green";
        }

        // 📅 DATA
        if (task.date) {
            let dateObj = new Date(task.date);
            let prettyDate = dateObj.toLocaleDateString("pl-PL");

            let dateSpan = document.createElement("small");
            dateSpan.textContent = " 📅 " + prettyDate;
            dateSpan.style.marginLeft = "10px";

            li.appendChild(dateSpan);
        }

        // ✏️ EDYCJA
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edytuj";

        editBtn.onclick = function (e) {
            e.stopPropagation();
            editTask(index);
        };

        // 🗑 USUŃ
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Usuń";

        deleteBtn.onclick = function (e) {
            e.stopPropagation();
            deleteTask(index);
        };

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });
}

// 💾 ZAPIS
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 📥 WCZYTANIE
function loadTasks() {
    let data = localStorage.getItem("tasks");
    if (data) {
        tasks = JSON.parse(data);
    }
}