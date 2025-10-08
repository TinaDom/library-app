// Library array
const myLibrary = [];

// --- BOOK CONSTRUCTOR ---
function Book(title, author, pages, read) {
  this.id = crypto.randomUUID(); // Unique ID for each book
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Toggle read status
Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

// --- ADD BOOK FUNCTION ---
function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  displayBooks(); // refresh UI after adding
}

// --- REMOVE BOOK FUNCTION ---
function removeBook(id) {
  const index = myLibrary.findIndex((book) => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    displayBooks();
  }
}

// --- DISPLAY BOOKS FUNCTION ---
function displayBooks() {
  const grid = document.querySelector('.book-grid');
  grid.innerHTML = ''; // Clear previous content

  myLibrary.forEach((book) => {
    const bookCard = document.createElement('div');
    bookCard.classList.add('book-card');

    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Status:</strong> ${book.read ? 'Read' : 'Not read'}</p>
      <button class="toggle-read">Toggle Read</button>
      <button class="remove-book">Remove</button>
    `;

    // --- TOGGLE READ ---
    const toggleBtn = bookCard.querySelector('.toggle-read');
    toggleBtn.addEventListener('click', () => {
      book.toggleRead();
      displayBooks();
    });

    // --- REMOVE BOOK ---
    const removeBtn = bookCard.querySelector('.remove-book');
    removeBtn.addEventListener('click', () => {
      removeBook(book.id);
    });

    grid.appendChild(bookCard);
  });
}

// --- TOGGLE FORM VISIBILITY ---
const addBookBtn = document.querySelector('.add-book-btn');
const formContainer = document.querySelector('.form-container');
addBookBtn.addEventListener('click', () => {
  formContainer.style.display =
    formContainer.style.display === 'block' ? 'none' : 'block';
});

// --- HANDLE FORM SUBMISSION ---
document.getElementById('bookForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  const read = document.getElementById('read').checked;

  addBookToLibrary(title, author, pages, read);

  e.target.reset(); // clear form
  formContainer.style.display = 'none'; // hide form
});

