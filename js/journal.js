/* =========================================================
   JOURNAL.JS — one notebook per book (saved as you type)
   Words and quotes saved here also go into My Dictionary.
   Needs: books.js. Used by: journal.html
   ========================================================= */

function initJournal() {
  const select = document.querySelector("#journal-book");
  const books = getBooks();
  if (books.length === 0) {
    select.innerHTML = `<option>No books yet</option>`;
    return;
  }

  select.innerHTML = books.map(b => `<option value="${esc(b.id)}">${esc(b.title)}</option>`).join("");
  const wanted = new URLSearchParams(window.location.search).get("book");   // journal.html?book=jane
  if (books.some(b => b.id === wanted)) select.value = wanted;

  const fields = document.querySelectorAll("[data-field]");
  const saved = document.querySelector("#journal-saved");
  const currentBook = () => books.find(b => b.id === select.value);

  // Fill the notebook with what was saved for this book
  function showBook() {
    const book = currentBook();
    const entry = load("journal", {})[book.id] || {};
    fields.forEach(field => { field.value = entry[field.dataset.field] || ""; });
    saved.textContent = "";

    const words = getWords().filter(w => w.book === book.title);
    document.querySelector("#journal-words").innerHTML = words.length
      ? words.map(w => `<li><strong>${esc(w.word)}</strong> ${esc(w.type || "")} ${esc(w.definition)}${w.example ? `<span class="hand">“${esc(w.example)}”</span>` : ""}</li>`).join("")
      : `<li class="muted">No words saved for this book yet.</li>`;

    const quotes = getQuotes().filter(q => q.book === book.title);
    document.querySelector("#journal-quotes").innerHTML = quotes.length
      ? quotes.map(q => `<blockquote>“${esc(q.text)}”</blockquote>`).join("")
      : `<p class="muted">No quotes saved for this book yet.</p>`;
  }
  select.addEventListener("change", showBook);

  // Save while typing
  fields.forEach(field => {
    field.addEventListener("input", () => {
      const all = load("journal", {});
      const id = select.value;
      all[id] = all[id] || {};
      all[id][field.dataset.field] = field.value;
      save("journal", all);
      saved.textContent = "Saved ✓";
    });
  });

  // Add a word to this book (and to the dictionary)
  document.querySelector("#journal-word-form").addEventListener("submit", event => {
    event.preventDefault();
    const f = event.target.elements;
    saveWords(getWords().concat({ word: f.word.value.trim(), type: "", definition: f.definition.value.trim(), example: f.example.value.trim(), book: currentBook().title }));
    event.target.reset();
    showBook();
  });

  // Add a quote to this book (and to the dictionary)
  document.querySelector("#journal-quote-form").addEventListener("submit", event => {
    event.preventDefault();
    const book = currentBook();
    saveQuotes(getQuotes().concat({ text: event.target.elements.text.value.trim(), author: book.author, book: book.title }));
    event.target.reset();
    showBook();
  });

  showBook();
}

initJournal();
