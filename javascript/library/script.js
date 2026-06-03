const form = document.querySelector(".add-book-form");
const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");
const isRead = document.querySelector("#read");

const myLibrary = [];

function Book(title,author,pages, isRead){
    if(!new.target){
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
};

function addBookToLibrary(title,author,pages, isRead){
    const newBook = new Book(title,author,pages, isRead);
    myLibrary.push(newBook);
};

function createCard(){
    
};




// add to library when submit is clicked
form.addEventListener("click", () =>{
    addBookToLibrary(title.value, author.value, pages.value, isRead.checked);
    createCard();
    form.reset();
});