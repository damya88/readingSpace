/* =========================================================
   LIBRARY.JS — shelves, add a book, upload a PDF or text file
   Needs: books.js, importer.js. Used by: library.html
   ========================================================= */

function renderLibrary() {
  const books = getBooks();
  Object.keys(STATUSES).forEach(status => {
    const shelf = document.querySelector("#shelf-" + status);
    const list = books.filter(book => book.status === status);
    shelf.innerHTML = list.length ? list.map(bookCard).join("") : `<p class="muted">Nothing here yet.</p>`;
  });
}

function initLibrary() {
  const dialog = document.querySelector("#book-dialog");
  const form = document.querySelector("#book-form");
  const message = document.querySelector("#book-message");

  document.querySelector("#add-book").addEventListener("click", () => dialog.showModal());
  document.querySelector("#upload-pdf").addEventListener("click", () => {
    dialog.showModal();
    form.elements.file.click();   // opens the file picker right away
  });
  document.querySelector("#cancel-book").addEventListener("click", () => { resetBookSearch(); dialog.close(); });

  // The file name becomes the title if the title is empty
  form.elements.file.addEventListener("change", () => {
    const file = form.elements.file.files[0];
    if (file && !form.elements.title.value) form.elements.title.value = file.name.replace(/\.[^.]+$/, "");
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const field = form.elements;
    message.textContent = "Saving…";

    // Turn the file or the pasted text into pages
    let pages = [];
    try {
      const file = field.file.files[0];
      if (file) pages = await readFile(file);
      else if (field.text.value.trim()) pages = splitIntoPages(field.text.value);
    } catch (error) {
      message.textContent = importErrorMessage(error);
      return;
    }

    const books = getBooks();
    const book = {
      id: "b" + Date.now(),
      title: field.title.value.trim(),
      author: field.author.value.trim() || "Unknown author",
      cover: "c" + (1 + books.length % 6),   // one of 6 cover colours (used if there is no real cover)
      coverUrl: selectedOnlineBook ? selectedOnlineBook.coverUrl : "",
      status: field.status.value,
      page: 0,
      furthest: 0
    };
    if (pages.length && !save("text-" + book.id, pages)) {
      message.textContent = "This book is too big to keep in the browser. Try a shorter file.";
      return;
    }

    saveBooks(books.concat(book));
    form.reset();
    resetBookSearch();
    message.textContent = "";
    dialog.close();
    renderLibrary();
  });

  renderLibrary();
}

initLibrary();
