/* =========================================================
   BOOKSEARCH.JS — search real books online (Open Library API)
   Fills the "Add a book" form with title, author and cover.
   Load it BEFORE library.js. Used by: library.html
   ========================================================= */

let selectedOnlineBook = null;   // the result the user picked (read by library.js)
let onlineResults = [];

// Ask Open Library for books matching the text
async function searchBooks(query) {
  const url = "https://openlibrary.org/search.json?limit=5&fields=title,author_name,cover_i,first_publish_year&q="
    + encodeURIComponent(query);
  const response = await fetch(url);
  if (!response.ok) throw new Error("Search failed");
  const data = await response.json();

  return data.docs.map(doc => ({
    title: doc.title,
    author: (doc.author_name || ["Unknown author"])[0],
    year: doc.first_publish_year,
    coverUrl: doc.cover_i ? "https://covers.openlibrary.org/b/id/" + doc.cover_i + "-M.jpg" : ""
  }));
}

// Clear the search (after saving or cancelling)
function resetBookSearch() {
  selectedOnlineBook = null;
  onlineResults = [];
  document.querySelector("#book-search-input").value = "";
  document.querySelector("#book-search-results").innerHTML = "";
  document.querySelector("#book-search-message").textContent = "";
}

function initBookSearch() {
  const form = document.querySelector("#book-form");
  const input = document.querySelector("#book-search-input");
  const list = document.querySelector("#book-search-results");
  const message = document.querySelector("#book-search-message");

  async function runSearch() {
    const query = input.value.trim();
    if (!query) return;
    message.textContent = "Searching…";
    list.innerHTML = "";
    try {
      onlineResults = await searchBooks(query);
    } catch (error) {
      message.textContent = "Couldn’t reach the search service. You can fill the form by hand.";
      return;
    }
    message.textContent = onlineResults.length ? "Pick a book to fill the form." : "No result. You can fill the form by hand.";
    list.innerHTML = onlineResults.map((book, index) => `
      <li>
        <button class="search-result" type="button" data-index="${index}">
          ${book.coverUrl ? `<img src="${esc(book.coverUrl)}" alt="" loading="lazy">` : `<span class="search-result__empty"></span>`}
          <span><strong>${esc(book.title)}</strong><br>
          <span class="muted">${esc(book.author)}${book.year ? " · " + book.year : ""}</span></span>
        </button>
      </li>`).join("");
  }

  document.querySelector("#book-search-button").addEventListener("click", runSearch);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") { event.preventDefault(); runSearch(); }   // Enter searches instead of saving the form
  });

  // The user picks one result
  list.addEventListener("click", event => {
    const button = event.target.closest(".search-result");
    if (!button) return;
    selectedOnlineBook = onlineResults[Number(button.dataset.index)];
    form.elements.title.value = selectedOnlineBook.title;
    form.elements.author.value = selectedOnlineBook.author;
    message.textContent = "Selected: " + selectedOnlineBook.title + ". Add a file or text below, or save now and add it later.";
  });
}

initBookSearch();
