import "./styles.css";
import {
    addTodo, populateProjectDropdown, setupFilterMenu, setupSortMenu,
    renderTodos, loadTodos, addProjectToList, loadProjects,
    updateProjectAmounts, updateViewAmounts, setupViews, setupProjectsClick,
    getVisibleTodos
} from "./DOM_manipulate.js";

const todos = loadTodos();

loadProjects(todos);
updateProjectAmounts(todos);
updateViewAmounts(todos);
renderTodos(getVisibleTodos(todos));
addTodo(todos);
addProjectToList(todos);
setupViews(todos);
setupProjectsClick(todos);

document.getElementById("add-task-btn").addEventListener("click", populateProjectDropdown);

setupFilterMenu((type, value) => {
    const filtered = filterTodos(getVisibleTodos(todos), type, value);
    renderTodos(filtered);
});

setupSortMenu((sortType) => {
    const sorted = sortTodos(getVisibleTodos(todos), sortType);
    renderTodos(sorted);
});

function filterTodos(todos, type, value) {
    if (!type) return todos;
    if (type === "priority") return todos.filter(t => t.priority === value);
    if (type === "status") return todos.filter(t => value === "completed" ? t.completed : !t.completed);
    if (type === "overdue") {
        const today = new Date(); today.setHours(0, 0, 0, 0);
        return todos.filter(t => t.date && new Date(t.date + "T00:00:00") < today && !t.completed);
    }
    return todos;
}

function sortTodos(todos, sortType) {
    const copy = [...todos];
    if (!sortType) return copy;
    if (sortType === "date") return copy.sort((a, b) => new Date(a.date || "9999-12-31") - new Date(b.date || "9999-12-31"));
    if (sortType === "priority") {
        const order = { high: 0, medium: 1, low: 2 };
        return copy.sort((a, b) => order[a.priority] - order[b.priority]);
    }
    if (sortType === "title") return copy.sort((a, b) => a.title.localeCompare(b.title));
    return copy;
}