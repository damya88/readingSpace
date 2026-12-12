/* =========================================================
   JOURNEY.JS — your reading statistics
   Needs: books.js, stats.js. Used by: journey.html
   ========================================================= */

function initJourney() {
  const settings = getSettings();
  const completed = getBooks().filter(b => b.status === "read" || b.status === "reread").length;
  const streak = currentStreak();
  const longest = Math.max(longestStreak(), streak);

  document.querySelector("#j-goal").textContent = settings.goal + " min";
  document.querySelector("#j-streak").textContent = streak + (streak === 1 ? " day" : " days");
  document.querySelector("#j-longest").textContent = longest + (longest === 1 ? " day" : " days");
  document.querySelector("#j-books").textContent = completed;
  document.querySelector("#j-time").textContent = formatTime(totalSeconds());
  document.querySelector("#j-pages").textContent = totalPages().toLocaleString("en-US");
  document.querySelector("#j-bars").innerHTML = weekBars(false);
}

initJourney();
