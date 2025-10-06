const myLibrary = [];

function Book(title, author, pages, read) {
   this.id = crypto.randomUUID();
   this.title = title;
   this.author = author;
   this.pages = pages;
   this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

// Temporary test books
addBookToLibrary("The Alchemist", "Paulo Coelho", 197, true);
addBookToLibrary("Atomic Habits", "James Clear", 250, false);

console.log(myLibrary);
