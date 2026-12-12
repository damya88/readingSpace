/* =========================================================
   BOOKS.JS — the library: read, update and display books
   Used by: Home, Library, Reading Space, Journal, Journey
   ========================================================= */

const STATUSES = { toread: "To Read", reading: "Currently Reading", read: "Read", reread: "Reread" };

// A book = { id, title, author, cover, coverUrl (optional), status, page (current), furthest (furthest page reached) }
function getBooks() {
  let list = load("books", null);
  if (!list) {   // first visit: copy the sample books (without their text)
    list = sampleBooks.map(b => ({ id: b.id, title: b.title, author: b.author, cover: b.cover, status: b.status, page: b.page, furthest: b.page }));
    save("books", list);
  }
  return list;
}
function saveBooks(list) { save("books", list); }
function getBook(id) { return getBooks().find(book => book.id === id); }
function updateBook(book) { saveBooks(getBooks().map(b => b.id === book.id ? book : b)); }

// The text of a book, as a list of pages
function getPages(book) {
  const sample = sampleBooks.find(b => b.id === book.id);
  return sample ? sample.pages : load("text-" + book.id, []);
}

function bookProgress(book) {
  const total = getPages(book).length;
  return total ? Math.round(book.page / total * 100) : 0;
}

// HTML of one clickable book card (used on Home and Library)
function bookCard(book) {
  const inProgress = book.status === "reading" || book.status === "reread";
  const percent = bookProgress(book);
  // If the book has a real cover (from the online search) it covers the CSS one; if it fails to load, the CSS cover stays
  const image = book.coverUrl
    ? `<img class="cover__image" src="${esc(book.coverUrl)}" alt="Cover of ${esc(book.title)}" loading="lazy" onerror="this.remove()">`
    : "";
  return `
    <a class="book" href="reading.html?book=${encodeURIComponent(book.id)}">
      <div class="cover cover--${esc(book.cover)}">${image}<span>${esc(book.title)}</span><small>${esc(book.author)}</small></div>
      <h3>${esc(book.title)}</h3>
      <p class="muted">${esc(book.author)}</p>
      <p class="tag tag--${book.status}">${STATUSES[book.status]}</p>
      ${inProgress ? `<div class="progress"><span style="width:${percent}%"></span></div>
      <p class="muted">${percent}% · page ${book.page} of ${getPages(book).length}</p>` : ""}
    </a>`;
}
