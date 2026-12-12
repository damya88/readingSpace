/* =========================================================
   STORAGE.JS — helpers used by every app page
   Load order: data.js, auth.js, storage.js
   Everything is saved in the browser, SEPARATELY for each account.
   ========================================================= */

// Every saved item starts with the user's id, so two accounts never mix
function userPrefix() {
  const user = currentUser();
  return user ? "btp-" + user.id + "-" : null;
}

// Make text safe before putting it inside HTML
function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Read / write / delete saved data
function load(name, fallback) {
  const prefix = userPrefix();
  if (!prefix) return fallback;
  try {
    const saved = localStorage.getItem(prefix + name);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}
function save(name, value) {
  const prefix = userPrefix();
  if (!prefix) return false;
  try {
    localStorage.setItem(prefix + name, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;   // storage full or blocked
  }
}
function remove(name) {
  const prefix = userPrefix();
  if (prefix) localStorage.removeItem(prefix + name);
}

// Mix a list in a random order
function shuffle(list) {
  return list.slice().sort(() => Math.random() - 0.5);
}

// Dates: "2026-12-05" keys, and "days ago" helper
function dateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return date.getFullYear() + "-" + month + "-" + day;
}
function daysAgo(n) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return date;
}
const todayNumber = Math.floor(Date.now() / 86400000);   // changes once a day

// Settings (the name starts as the one used at registration)
function getSettings() {
  const user = currentUser();
  return Object.assign({ name: user ? user.name : "", goal: 10, reminders: true, forgiveness: true }, load("settings", {}));
}

// Dictionary
function getWords()  { return load("words", sampleWords); }
function saveWords(list)  { save("words", list); }
function getQuotes() { return load("quotes", sampleQuotes); }
function saveQuotes(list) { save("quotes", list); }

// Reading log: { "2026-12-05": { seconds: 600, pages: 12, books: { jane: 420 } } }
function getLog() {
  return load("log", {});           // a new account starts with an empty history
}
function addToLog(seconds, pages, bookId) {
  const log = getLog();
  const key = dateKey();
  const day = log[key] || { seconds: 0, pages: 0 };
  day.seconds += seconds;
  day.pages += pages;
  if (bookId && seconds) {          // time per book
    day.books = day.books || {};
    day.books[bookId] = (day.books[bookId] || 0) + seconds;
  }
  log[key] = day;
  save("log", log);
}

// Demo only: adds about three weeks of sample reading days (never overwrites real days)
function loadDemoHistory() {
  const log = getLog();
  demoLogDays.forEach(([ago, seconds, pages]) => {
    const key = dateKey(daysAgo(ago));
    if (!log[key]) log[key] = { seconds, pages };
  });
  save("log", log);
}
