const myLibrary = [];

function Book({ title, author, pages, read }) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

function addBookToLibrary(bookData) {
  const book = new Book(bookData);
  myLibrary.push(book);
  renderLibrary();
}

const libraryEl = document.querySelector("#library");
const dialog = document.querySelector("#book-dialog");
const form = document.querySelector("#book-form");
const newBookBtn = document.querySelector("#new-book");
const cancelBtn = document.querySelector("#cancel");
const template = document.querySelector("#book-template");

newBookBtn.addEventListener("click", () => {
  form.reset();
  dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
  dialog.close();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const bookData = {
    title: data.get("title"),
    author: data.get("author"),
    pages: data.get("pages"),
    read: data.get("read") ? true : false,
  };

  addBookToLibrary(bookData);
  dialog.close();
});

function renderLibrary() {
  libraryEl.innerHTML = "";
  myLibrary.forEach((book) => {
    const card = template.content.cloneNode(true);
    const cardE1 = card.querySelector(".card");
    cardE1.dataset.id = book.id;

    card.querySelector(".title").textContent = book.title;
    card.querySelector(".author").textContent = "By " + book.author;
    card.querySelector(".pages").textContent = book.pages + " pages";

    const badge =card.querySelector('.badge');
    if(book.read){
        badge.textContent ="Read";
        badge.classList.add('read');
        badge.classList.remove('unread');
    } else{
      badge.textContent = "Not read";
      badge.classList.add('unread');
      badge.classList.remove('read');  
    }
    libraryEl.appendChild(card);
  });
}


libraryEl.addEventListener('click',e=>{
    const cardE1=e.target.closest('.card');
    if(!cardE1) return;
    const id=cardE1.dataset.id;
    const book=myLibrary.find(b => b.id === id);
    
      if (e.target.classList.contains('toggle-read')) {
    book.toggleRead();
    renderLibrary();
  }
  if (e.target.classList.contains('remove')) {
    const index = myLibrary.findIndex(b => b.id === id);
    if (index > -1) {
      myLibrary.splice(index, 1);
      renderLibrary();
    }
  }

})