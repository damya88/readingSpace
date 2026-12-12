/* =========================================================
   HOME.JS — the dashboard: goal, reading time, statistics, quote
   Needs: books.js, stats.js. Used by: home.html
   ========================================================= */

function initHome() {
  const settings = getSettings();

  // Greeting + a gentle message that changes every day
  const hour = new Date().getHours();
  const hello = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  document.querySelector("#greeting").textContent = hello + (settings.name ? ", " + settings.name : "") + ".";
  const messages = [
    "Ten quiet minutes with your book is all today asks.",
    "A few pages are enough. The story will wait for you.",
    "Rain on the window, tea within reach: a perfect reading hour.",
    "Missed a day? Your shelf kept your place.",
    "Small, steady pages build a whole library."
  ];
  document.querySelector("#motivation").textContent = messages[todayNumber % messages.length];

  // Today's goal ring
  const goalSeconds = settings.goal * 60;
  const done = secondsOn(new Date());
  const percent = Math.min(100, Math.round(done / goalSeconds * 100));
  const streak = currentStreak();
  document.querySelector("#goal-ring").style.setProperty("--value", percent + "%");
  document.querySelector("#goal-minutes").textContent = Math.floor(done / 60);
  document.querySelector("#goal-label").textContent = "of " + settings.goal + " min";

  let message;
  if (percent >= 100) message = "Today’s goal is done. Anything more is a bonus.";
  else if (done > 0) message = "Just " + Math.ceil((goalSeconds - done) / 60) + " more minutes and today’s goal is done.";
  else if (streak > 0) message = "Your " + streak + "-day streak is waiting. A few minutes will keep it going.";
  else message = "A new streak starts with a single page. No pressure.";
  document.querySelector("#goal-message").textContent = message;

  // "Continue reading" goes to the book you read last
  const books = getBooks();
  const current = books.find(b => b.id === load("current", "")) || books.find(b => b.status === "reading" || b.status === "reread");
  const link = document.querySelector("#continue-link");
  if (current) {
    link.href = "reading.html?book=" + encodeURIComponent(current.id);
    link.title = current.title;
  } else {
    link.href = "library.html";
    link.textContent = "Choose a book";
  }

  // Reading time
  const weekSeconds = thisWeek().reduce((sum, day) => sum + day.seconds, 0);
  const best = bestDay();
  const average = averageSeconds();
  document.querySelector("#t-today").textContent = formatTime(done);
  document.querySelector("#t-today-sub").textContent = percent + "% of your " + settings.goal + "-minute goal";
  document.querySelector("#t-week").textContent = formatTime(weekSeconds);
  document.querySelector("#t-week-sub").textContent = "Monday to Sunday";
  document.querySelector("#t-total").textContent = formatTime(totalSeconds());
  document.querySelector("#t-total-sub").textContent = average ? "About " + formatTime(average) + " on a reading day" : "Your first session starts it";
  document.querySelector("#t-best").textContent = best.seconds ? formatTime(best.seconds) : "—";
  document.querySelector("#t-best-sub").textContent = best.seconds
    ? new Date(best.key + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long" })
    : "No reading yet";

  // Progress
  const completed = books.filter(b => b.status === "read" || b.status === "reread").length;
  const longest = Math.max(longestStreak(), streak);
  document.querySelector("#streak-value").textContent = streak + (streak === 1 ? " day" : " days");
  let leaves = "";
  for (let i = 0; i < 7; i++) leaves += i < streak ? `<i class="on"></i>` : `<i></i>`;
  document.querySelector("#streak-leaves").innerHTML = leaves;
  document.querySelector("#longest-value").textContent = longest + (longest === 1 ? " day" : " days");
  document.querySelector("#pages-value").textContent = totalPages().toLocaleString("en-US");
  document.querySelector("#books-value").textContent = completed;

  // This week + where the time goes
  document.querySelector("#week-bars").innerHTML = weekBars(true);
  const perBook = timeByBook();
  const longestTime = perBook.length ? perBook[0].seconds : 1;
  document.querySelector("#book-time").innerHTML = perBook.length
    ? perBook.map(item => `
        <li>
          <div class="time-list__row"><span>${esc(item.title)}</span><span class="muted">${formatTime(item.seconds)}</span></div>
          <div class="progress"><span style="width:${Math.round(item.seconds / longestTime * 100)}%"></span></div>
        </li>`).join("")
    : `<li class="muted">Read a book to see where your time goes.</li>`;

  // Books being read
  const reading = books.filter(b => b.status === "reading" || b.status === "reread");
  document.querySelector("#home-reading").innerHTML = reading.length
    ? reading.map(bookCard).join("")
    : `<p class="muted">No book in progress. <a href="library.html">Pick one from your library.</a></p>`;

  // Quote of the day (one per day, from your own quotes)
  const quotes = getQuotes();
  if (quotes.length) {
    const quote = quotes[todayNumber % quotes.length];
    document.querySelector("#quote-of-the-day").innerHTML = `
      <blockquote>“${esc(quote.text)}”
        <cite>${esc(quote.author || "Unknown")}${quote.book ? " · " + esc(quote.book) : ""}</cite>
      </blockquote>`;
  }
}

initHome();
