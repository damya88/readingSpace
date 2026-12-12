/* =========================================================
   DICTIONARY.JS — your words and quotes: search, add, delete
   Used by: dictionary.html
   ========================================================= */

function initDictionary() {
  const wordList = document.querySelector("#word-list");
  const quoteList = document.querySelector("#quote-list");
  const search = document.querySelector("#dictionary-search");

  // true if the search term appears in one of the texts
  function matches(term, texts) {
    return texts.join(" ").toLowerCase().includes(term);
  }

  function render() {
    const term = search ? search.value.trim().toLowerCase() : "";

    const words = getWords()
      .map((word, index) => ({ word, index }))   // keep the position, to delete the right one
      .filter(item => matches(term, [item.word.word, item.word.definition, item.word.book || ""]))
      .sort((a, b) => a.word.word.localeCompare(b.word.word));
    wordList.innerHTML = words.length ? words.map(({ word: w, index }) => `
      <article class="card entry">
        <h3>${esc(w.word)} <span class="entry__type">${esc(w.type || "")}</span></h3>
        <p>${esc(w.definition)}</p>
        ${w.example ? `<p class="hand">“${esc(w.example)}”</p>` : ""}
        ${w.book ? `<p class="muted">From ${esc(w.book)}</p>` : ""}
        <button class="link-button" type="button" data-delete-word="${index}">Delete</button>
      </article>`).join("") : `<p class="muted">No words found.</p>`;

    const quotes = getQuotes()
      .map((quote, index) => ({ quote, index }))
      .filter(item => matches(term, [item.quote.text, item.quote.author || "", item.quote.book || ""]));
    quoteList.innerHTML = quotes.length ? quotes.map(({ quote: q, index }) => `
      <blockquote class="card quote-entry">“${esc(q.text)}”
        <cite>${esc(q.author || "Unknown")}${q.book ? " · " + esc(q.book) : ""}</cite>
        <button class="link-button" type="button" data-delete-quote="${index}">Delete</button>
      </blockquote>`).join("") : `<p class="muted">No quotes found.</p>`;
  }

  if (search) search.addEventListener("input", render);

  // One listener for all Delete buttons
  document.addEventListener("click", event => {
    const wordButton = event.target.closest("[data-delete-word]");
    const quoteButton = event.target.closest("[data-delete-quote]");
    if (wordButton) {
      const words = getWords();
      words.splice(Number(wordButton.dataset.deleteWord), 1);
      saveWords(words);
      render();
    }
    if (quoteButton) {
      const quotes = getQuotes();
      quotes.splice(Number(quoteButton.dataset.deleteQuote), 1);
      saveQuotes(quotes);
      render();
    }
  });

  document.querySelector("#word-form").addEventListener("submit", event => {
    event.preventDefault();
    const f = event.target.elements;
    saveWords(getWords().concat({ word: f.word.value.trim(), type: f.type ? f.type.value : "", definition: f.definition.value.trim(), example: f.example.value.trim(), book: f.book.value.trim() }));
    event.target.reset();
    render();
  });

  document.querySelector("#quote-form").addEventListener("submit", event => {
    event.preventDefault();
    const f = event.target.elements;
    saveQuotes(getQuotes().concat({ text: f.text.value.trim(), author: f.author.value.trim(), book: f.book.value.trim() }));
    event.target.reset();
    render();
  });

  render();
}

initDictionary();
