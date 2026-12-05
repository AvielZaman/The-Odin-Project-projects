import { format } from "date-fns";
import Todo from "./todo.js";

// tracks which view/project is currently selected
let currentView = { type: "all", value: null, label: "All tasks" };

function setupFilterMenu(onFilterChange) {
    const filterBtn = document.getElementById("filter-btn");
    const filterMenu = document.getElementById("filter-menu");

    filterBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        filterMenu.classList.toggle("hidden");
    });

    document.addEventListener("click", () => filterMenu.classList.add("hidden"));

    filterMenu.querySelectorAll("li").forEach(item => {
        item.addEventListener("click", () => {
            const type = item.dataset.filterType;
            const value = item.dataset.filterValue;
            filterMenu.classList.add("hidden");
            onFilterChange(type === "clear" ? null : type, value);
        });
    });
}

function setupSortMenu(onSortChange) {
    const sortBtn = document.getElementById("sort-btn");
    const sortMenu = document.getElementById("sort-menu");

    sortBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sortMenu.classList.toggle("hidden");
    });

    document.addEventListener("click", () => sortMenu.classList.add("hidden"));

    sortMenu.querySelectorAll("li").forEach(item => {
        item.addEventListener("click", () => {
            sortMenu.classList.add("hidden");
            onSortChange(item.dataset.sort || null);
        });
    });
}

function populateProjectDropdown() {
    const projectBtns = document.querySelectorAll("#projects-items .project-btn");
    const select = document.getElementById("project");
    select.innerHTML = "";
    projectBtns.forEach(btn => {
        const name = btn.querySelector(".btn-left").lastChild.textContent.trim();
        const option = document.createElement("option");
        option.textContent = name;
        select.appendChild(option);
    });
}

function formatRelativeDate(dateStr) {
    if (!dateStr) return "";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateStr + "T00:00:00");
    const diffDays = Math.round((date - today) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "Today";
    if (diffDays === -1) return "Yesterday";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
    return `In ${diffDays} days`;
}

function isToday(dateStr) {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateStr + "T00:00:00");
    return date.getTime() === today.getTime();
}

function isUpcoming(dateStr) {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateStr + "T00:00:00");
    return date.getTime() > today.getTime();
}

// returns todos matching whatever view/project is currently selected
function getVisibleTodos(todos) {
    if (currentView.type === "today") return todos.filter(t => isToday(t.date));
    if (currentView.type === "upcoming") return todos.filter(t => isUpcoming(t.date));
    if (currentView.type === "project") return todos.filter(t => t.project === currentView.value);
    return todos; // "all"
}

function setActiveButton(clickedBtn) {
    document.querySelectorAll("#views-items .view-btn, #projects-items .project-btn")
        .forEach(b => b.classList.remove("active"));
    clickedBtn.classList.add("active");
}

function setupViews(todos) {
    const viewBtns = document.querySelectorAll("#views-items .view-btn");
    const topHeader = document.querySelector(".top-header");

    viewBtns.forEach(btn => {
        const label = btn.firstChild.textContent.trim();

        // default: "All tasks" starts active, matching currentView's default
        if (label === "All tasks") btn.classList.add("active");

        btn.addEventListener("click", () => {
            setActiveButton(btn);

            if (label === "Today") currentView = { type: "today", value: null, label };
            else if (label === "Upcoming") currentView = { type: "upcoming", value: null, label };
            else currentView = { type: "all", value: null, label: "All tasks" };

            topHeader.textContent = currentView.label;
            renderTodos(getVisibleTodos(todos));
        });
    });
}

function setupProjectsClick(todos) {
    const projectsList = document.getElementById("projects-items");
    const topHeader = document.querySelector(".top-header");

    projectsList.addEventListener("click", (e) => {
        const btn = e.target.closest(".project-btn");
        if (!btn) return;

        const name = btn.querySelector(".btn-left").lastChild.textContent.trim();
        setActiveButton(btn);
        currentView = { type: "project", value: name, label: name };
        topHeader.textContent = name;
        renderTodos(getVisibleTodos(todos));
    });
}

function renderChecklist(checklist, container) {
    container.innerHTML = "";
    checklist.forEach((item) => {
        const label = document.createElement("label");
        label.classList.add("check-item");
        if (item.completed) label.classList.add("completed");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.completed;
        checkbox.addEventListener("change", () => {
            item.completed = checkbox.checked;
            label.classList.toggle("completed", checkbox.checked);
        });

        label.append(checkbox, " " + item.text);
        container.appendChild(label);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.classList.add("add-check-item");
    addBtn.textContent = "Add item";
    addBtn.addEventListener("click", () => {
        const text = prompt("New checklist item:");
        if (!text) return;
        checklist.push({ text, completed: false });
        renderChecklist(checklist, container);
    });
    container.appendChild(addBtn);
}

function updateTodo(todo, title, desc, date, project, priority, checklist, todos) {
    todo.title = title;
    todo.desc = desc;
    todo.date = date;
    todo.project = project;
    todo.priority = priority;
    todo.checklist = checklist;
    saveTodos(todos);
    renderTodos(getVisibleTodos(todos));
    updateProjectAmounts(todos);
    updateViewAmounts(todos);
}

function openClosePanel(todo, todos) {
    const container = document.getElementById('container');
    container.classList.toggle('panel-open');

    if (!todo) return;

    const detailTitle = document.getElementById('detail-title');
    const detailDesc = document.getElementById('detail-desc');
    const detailDate = document.getElementById('detail-due-date');
    const detailProject = document.getElementById('detail-project');
    const detailPriorityBtns = document.querySelectorAll('#detail-panel .priority-btn');
    const checklistContainer = document.querySelector('#detail-panel .checklist');

    detailTitle.value = todo.title;
    detailDesc.value = todo.desc;
    detailDate.value = todo.date;
    detailProject.value = todo.project;

    detailPriorityBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.value === todo.priority) btn.classList.add('active');
    });

    detailPriorityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            detailPriorityBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    renderChecklist(todo.checklist, checklistContainer);

    document.getElementById('detail-save').addEventListener('click', () => {
        container.classList.remove('panel-open');
        updateTodo(todo,
            detailTitle.value,
            detailDesc.value,
            detailDate.value,
            detailProject.value,
            document.querySelector('#detail-panel .priority-btn.active')?.dataset.value ?? todo.priority,
            todo.checklist,
            todos
        );
    }, { once: true });

    document.getElementById('detail-cancel').addEventListener('click', () => {
        container.classList.remove('panel-open');
    }, { once: true });
}

function buildTodoElement(todo, todos) {
    const pPriority = document.createElement("p");
    pPriority.classList.add("tag", todo.priority);
    pPriority.textContent = todo.priority;

    const pDate = document.createElement("p");
    pDate.textContent = formatRelativeDate(todo.date);

    const pProject = document.createElement("p");
    pProject.textContent = todo.project;

    const pProgress = document.createElement("p");
    pProgress.classList.add("checklist-progress");
    const completedCount = todo.checklist.filter(i => i.completed).length;
    pProgress.textContent = todo.checklist.length > 0 ? `${completedCount}/${todo.checklist.length}` : "";

    const bottomDiv = document.createElement("div");
    bottomDiv.classList.add("bottom");
    bottomDiv.append(pPriority, pDate, pProject, pProgress);

    const h2 = document.createElement("h2");
    h2.textContent = todo.title;

    const todoDetailsDiv = document.createElement("div");
    todoDetailsDiv.classList.add("todo-details");
    todoDetailsDiv.append(h2, bottomDiv);

    const input = document.createElement("input");
    input.type = "radio";
    input.checked = todo.completed;

    const radioDiv = document.createElement("div");
    radioDiv.classList.add("radio");
    radioDiv.append(input, todoDetailsDiv);

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-todo-btn");
    deleteBtn.textContent = "✕";
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // don't open the panel
        todos.splice(todos.indexOf(todo), 1);
        saveTodos(todos);
        renderTodos(getVisibleTodos(todos));
        updateProjectAmounts(todos);
        updateViewAmounts(todos);
    });

    const viewTodoItemDiv = document.createElement("div");
    viewTodoItemDiv.classList.add("view-todos-item");
    viewTodoItemDiv.append(radioDiv, deleteBtn);
    viewTodoItemDiv.addEventListener('click', () => openClosePanel(todo, todos));

    return viewTodoItemDiv;
}

function renderTodos(todos) {
    const viewsTodomContainer = document.querySelector(".view-todos");
    const heading = viewsTodomContainer.querySelector(".group-heading");
    viewsTodomContainer.innerHTML = "";
    viewsTodomContainer.appendChild(heading);
    todos.forEach(todo => viewsTodomContainer.appendChild(buildTodoElement(todo, todos)));
}

function addTodo(todos) {
    const form = document.querySelector(".add-task-form");
    const title = document.getElementById("title");
    const desc = document.getElementById("desc");
    const date = document.getElementById("due-date");
    const project = document.getElementById("project");
    const priorityBtns = document.querySelectorAll(".priority-btn");

    priorityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            priorityBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        let dateData = date.value;
        if (dateData) dateData = format(new Date(dateData + "T00:00:00"), "yyyy-MM-dd");

        const priorityData = document.querySelector(".priority-btn.active")?.dataset.value ?? "medium";
        const newTodo = new Todo(title.value, desc.value, dateData, project.value, priorityData);
        todos.push(newTodo);
        saveTodos(todos);
        renderTodos(getVisibleTodos(todos));
        updateProjectAmounts(todos);
        updateViewAmounts(todos);

        document.getElementById('add-task-dialog').close();
        form.reset();
    });
}

function saveTodos(todos) {
    localStorage.setItem("todos", JSON.stringify(todos.map(t => ({
        title: t.title,
        desc: t.desc,
        date: t.date,
        project: t.project,
        priority: t.priority,
        checklist: t.checklist,
        completed: t.completed
    }))));
}

function loadTodos() {
    const stored = localStorage.getItem("todos");
    if (!stored) return [];
    return JSON.parse(stored).map(data => {
        const todo = new Todo(data.title, data.desc, data.date, data.project, data.priority);
        todo.checklist = data.checklist;
        todo.completed = data.completed;
        return todo;
    });
}

function getRandomColor() {
    return "#" + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, "0");
}

function saveProjects() {
    const lis = [...document.querySelectorAll("#projects-items li")];
    const projects = lis.map(li => ({
        name: li.querySelector(".btn-left").lastChild.textContent.trim(),
        color: li.querySelector(".circle").style.backgroundColor
    }));
    localStorage.setItem("projects", JSON.stringify(projects));
}

function loadProjects(todos) {
    const stored = localStorage.getItem("projects");
    if (!stored) return;
    const projectsList = document.getElementById("projects-items");
    JSON.parse(stored).forEach(({ name, color }) =>
        buildProjectElement(name, projectsList, color, todos)
    );
}

function updateProjectAmounts(todos) {
    document.querySelectorAll("#projects-items li").forEach(li => {
        const name = li.querySelector(".btn-left").lastChild.textContent.trim();
        const amountEl = li.querySelector(".amount");
        amountEl.textContent = todos.filter(t => t.project === name).length;
    });
}

function updateViewAmounts(todos) {
    document.querySelectorAll("#views-items .view-btn").forEach(btn => {
        const label = btn.firstChild.textContent.trim();
        const amountEl = btn.querySelector(".amount");
        if (!amountEl) return;
        if (label === "Today") amountEl.textContent = todos.filter(t => isToday(t.date)).length;
        if (label === "All tasks") amountEl.textContent = todos.length;
    });
}

function buildProjectElement(projectName, projectsList, color = null, todos = null) {
    const projectColor = color ?? getRandomColor();

    const circleDiv = document.createElement("div");
    circleDiv.classList.add("circle");
    circleDiv.style.backgroundColor = projectColor;

    const btnLeftDiv = document.createElement("div");
    btnLeftDiv.classList.add("btn-left");
    btnLeftDiv.append(circleDiv, projectName);

    const span = document.createElement("span");
    span.classList.add("amount");
    span.textContent = "0";

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-project-btn");
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", (e) => {
        e.stopPropagation();

        if (todos) {
            const projectTodos = todos.filter(t => t.project === projectName);
            if (projectTodos.length > 0) {
                const confirmed = confirm(
                    `"${projectName}" has ${projectTodos.length} todo(s). Deleting this project will also delete all its todos. Continue?`
                );
                if (!confirmed) return;

                const toDelete = todos.filter(t => t.project === projectName);
                toDelete.forEach(t => todos.splice(todos.indexOf(t), 1));
                saveTodos(todos);
            }

            // if the deleted project was the active view, fall back to "All tasks"
            if (currentView.type === "project" && currentView.value === projectName) {
                currentView = { type: "all", value: null, label: "All tasks" };
                document.querySelector(".top-header").textContent = "All tasks";
                const allTasksBtn = [...document.querySelectorAll("#views-items .view-btn")]
                    .find(b => b.firstChild.textContent.trim() === "All tasks");
                if (allTasksBtn) setActiveButton(allTasksBtn);
            }

            renderTodos(getVisibleTodos(todos));
            updateViewAmounts(todos);
        }

        li.remove();
        saveProjects();
    });

    const projectBtn = document.createElement("button");
    projectBtn.classList.add("project-btn");
    projectBtn.append(btnLeftDiv, span);

    const li = document.createElement("li");
    li.append(projectBtn, removeBtn);
    projectsList.appendChild(li);
}

function addProjectToList(todos) {
    const addBtn = document.getElementById("add-project");
    const projectsList = document.getElementById("projects-items");

    addBtn.addEventListener("click", () => {
        const projectName = prompt("What's your new project's name?");
        if (!projectName) return;
        buildProjectElement(projectName, projectsList, null, todos);
        saveProjects();
    });
}

export {
    openClosePanel, addTodo, populateProjectDropdown,
    setupFilterMenu, setupSortMenu, renderTodos,
    saveTodos, loadTodos, addProjectToList, loadProjects,
    buildProjectElement, saveProjects, updateProjectAmounts,
    updateViewAmounts, setupViews, setupProjectsClick, getVisibleTodos
};