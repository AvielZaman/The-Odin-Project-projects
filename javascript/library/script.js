const form = document.querySelector(".add-book-form");
const dialog = document.querySelector("#add-book-dialog");
const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");
const isRead = document.querySelector("#read");
const emptyMode = document.querySelector(".empty-books-mode");

const myLibrary = [];

function Book(title, author, pages, isRead) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
};

Book.prototype.readStatus = function () {
    this.isRead = !this.isRead;
};

function addBookToLibrary(title, author, pages, isRead) {
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
};

function removeBookFromLibrary(id) {
    const index = myLibrary.findIndex((book) => book.id === id);
    if (index != -1)
        myLibrary.splice(index, 1);
}

function renderLibrary() {
    const booksSection = document.querySelector(".books-section")

    // Clear any existing grid so we don't duplicate on re-render
    const existingGrid = booksSection.querySelector(".books-grid");
    if (existingGrid) existingGrid.remove();

    if (myLibrary.length === 0) {
        emptyMode.style.display = "flex"; // show empty state again
        return;
    }

    emptyMode.style.display = "none"; // hide empty state

    // Create the grid ONCE
    const gridDiv = document.createElement("div");
    gridDiv.classList.add("books-grid");

    myLibrary.forEach((book) => {
        const cardDiv = document.createElement("div");
        cardDiv.classList.add("book-card");
        cardDiv.dataset.id = book.id; // links DOM element to data object

        const titleHeader = document.createElement("h2");
        titleHeader.textContent = book.title;

        const authorP = document.createElement("p");
        authorP.textContent = book.author;

        const pagesP = document.createElement("p");
        pagesP.textContent = `${book.pages} pages`;

        const isReadP = document.createElement("p");
        isReadP.textContent = book.isRead ? "✓ Read" : "✗ Not Read";

        const toggleBtn = document.createElement("button");
        toggleBtn.textContent = "Toggle Read";
        toggleBtn.addEventListener("click", () => {
            book.readStatus();  // mutate the data
            renderLibrary();    // redraw from data
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("remove-btn");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            removeBookFromLibrary(book.id);
            renderLibrary();
        });


        // 1. Build the card by appending children into cardDiv
        cardDiv.appendChild(titleHeader);
        cardDiv.appendChild(authorP);
        cardDiv.appendChild(pagesP);
        cardDiv.appendChild(isReadP);
        cardDiv.appendChild(toggleBtn);
        cardDiv.appendChild(deleteBtn);

        // 2. Append the finished card into the grid
        gridDiv.appendChild(cardDiv);
    });

    // 3. Append the finished grid into the page
    booksSection.appendChild(gridDiv);
};


// add to library when submit is clicked
form.addEventListener("submit", (e) => {
    e.preventDefault();
    addBookToLibrary(title.value, author.value, pages.value, isRead.checked);
    renderLibrary();
    form.reset();
    dialog.close();
});


// Seed a couple of books so the page isn't empty on load
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("Dune", "Frank Herbert", 412, true);
renderLibrary();