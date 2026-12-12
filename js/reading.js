/* =========================================================
   READING.JS — the Reading Space
   Next / previous page, progress, session timer, shelf, finish.
   Needs: books.js, stats.js, importer.js. Used by: reading.html
   ========================================================= */

function initReading() {
  const id = new URLSearchParams(window.location.search).get("book");
  const books = getBooks();
  const book = books.find(b => b.id === id)
    || books.find(b => b.id === load("current", ""))
    || books.find(b => b.status === "reading")
    || books[0];

  // No book at all
  if (!book) {
    document.querySelector("#no-book").hidden = false;
    return;
  }

  const pages = getPages(book);
  const total = pages.length;

  // This book has no text yet: ask for a file or pasted text
  if (total === 0) {
    document.querySelector("#attach-box").hidden = false;
    document.querySelector("#attach-title").textContent = "“" + book.title + "” has no text yet";
    initAttachForm(book);
    return;
  }

  document.querySelector("#reader").hidden = false;
  save("current", book.id);

  // Opening a "To Read" book starts it
  if (book.status === "toread") book.status = "reading";
  if (book.page < 1) book.page = 1;
  if (book.furthest < 1) {            // first time on page 1
    book.furthest = 1;
    addToLog(0, 1, book.id);
  }

  const text = document.querySelector("#reading-text");
  const prev = document.querySelector("#prev-page");
  const next = document.querySelector("#next-page");
  const shelf = document.querySelector("#shelf-select");
  const note = document.querySelector("#finish-note");

  document.querySelector("#reading-title").textContent = book.title;
  document.querySelector("#reading-meta").textContent = book.author;
  document.querySelector("#reading-total").textContent = total;
  document.querySelector("#journal-link").href = "journal.html?book=" + encodeURIComponent(book.id);
  document.querySelector("#finish-journal").href = "journal.html?book=" + encodeURIComponent(book.id);
  document.title = book.title + " · Between the Pages";
  shelf.value = book.status;

  // Show the current page
  function showPage() {
    text.innerHTML = pages[book.page - 1].split("\n\n").map(p => `<p>${esc(p)}</p>`).join("");
    document.querySelector("#page-indicator").textContent = "Page " + book.page + " of " + total;
    document.querySelector("#reading-page").textContent = book.page;
    document.querySelector("#reading-bar").style.width = Math.round(book.page / total * 100) + "%";
    prev.disabled = book.page <= 1;
    next.textContent = book.page >= total ? "Finish book" : "Next page →";
    updateBook(book);
  }

  function goTo(page) {
    book.page = page;
    if (page > book.furthest) {       // a page read for the first time counts
      book.furthest = page;
      addToLog(0, 1, book.id);
    }
    showPage();
    document.querySelector(".paper").scrollIntoView({ block: "start" });
  }

  function finishBook() {
    book.status = "read";
    shelf.value = "read";
    updateBook(book);
    note.hidden = false;
    note.scrollIntoView({ block: "center" });
  }

  prev.addEventListener("click", () => { if (book.page > 1) goTo(book.page - 1); });
  next.addEventListener("click", () => { if (book.page < total) goTo(book.page + 1); else finishBook(); });

  // Arrow keys turn pages too
  document.addEventListener("keydown", event => {
    if (/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === "ArrowRight") next.click();
    if (event.key === "ArrowLeft" && !prev.disabled) prev.click();
  });

  // Change the shelf (rereading a finished book starts again at page 1)
  shelf.addEventListener("change", () => {
    const before = book.status;
    book.status = shelf.value;
    if (book.status === "reread" && before === "read") {
      book.page = 1;
      book.furthest = 1;
      note.hidden = true;
    }
    showPage();
  });

  document.querySelector("#remove-book").addEventListener("click", () => {
    if (!confirm("Remove “" + book.title + "” from your library?")) return;
    saveBooks(getBooks().filter(b => b.id !== book.id));
    remove("text-" + book.id);
    window.location.href = "library.html";
  });

  // Session timer: counts only while the tab is visible and not paused
  let sessionSeconds = 0;
  let running = true;
  const timer = document.querySelector("#timer");
  const todayProgress = document.querySelector("#today-progress");
  const goal = getSettings().goal;

  function showTimes() {
    const mm = String(Math.floor(sessionSeconds / 60)).padStart(2, "0");
    const ss = String(sessionSeconds % 60).padStart(2, "0");
    timer.textContent = mm + ":" + ss;
    todayProgress.textContent = Math.floor(secondsOn(new Date()) / 60) + " / " + goal + " min today";
  }
  setInterval(() => {
    if (!running || document.hidden) return;
    sessionSeconds++;
    addToLog(1, 0, book.id);
    showTimes();
  }, 1000);

  const pause = document.querySelector("#pause-session");
  pause.addEventListener("click", () => {
    running = !running;
    pause.textContent = running ? "Pause session" : "Resume session";
  });

  showPage();
  showTimes();
}

// Form to give a text to a book that has none
function initAttachForm(book) {
  const form = document.querySelector("#attach-form");
  const message = document.querySelector("#attach-message");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    message.textContent = "Reading…";
    let pages = [];
    try {
      const file = form.elements.file.files[0];
      pages = file ? await readFile(file) : splitIntoPages(form.elements.text.value);
    } catch (error) {
      message.textContent = importErrorMessage(error);
      return;
    }
    if (pages.length === 0) { message.textContent = "Please choose a file or paste some text."; return; }
    if (!save("text-" + book.id, pages)) { message.textContent = "This text is too big to keep in the browser."; return; }
    window.location.reload();
  });
}

initReading();
