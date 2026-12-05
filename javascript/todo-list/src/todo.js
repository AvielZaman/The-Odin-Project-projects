class Todo {
    #title;
    #desc;
    #date;
    #project;
    #priority;
    #checklist;
    #completed;

    constructor(title, desc, date, project, priority) {
        this.#title = title;
        this.#desc = desc;
        this.#date = date;
        this.#project = project;
        this.#priority = priority;
        this.#checklist = [];
        this.#completed = false;
    }

    get title() { return this.#title; }
    set title(v) { this.#title = v; }
    get desc() { return this.#desc; }
    set desc(v) { this.#desc = v; }
    get date() { return this.#date; }
    set date(v) { this.#date = v; }
    get project() { return this.#project; }
    set project(v) { this.#project = v; }
    get priority() { return this.#priority; }
    set priority(v) { this.#priority = v; }
    get checklist() { return this.#checklist; }
    set checklist(v) { this.#checklist = v; }
    get completed() { return this.#completed; }
    set completed(v) { this.#completed = v; }
}

export default Todo;