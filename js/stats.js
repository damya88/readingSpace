/* =========================================================
   STATS.JS — streaks, totals and weekly activity
   All numbers come from the reading log (see storage.js)
   ========================================================= */

function secondsOn(date) {
  const day = getLog()[dateKey(date)];
  return day ? day.seconds : 0;
}
function isActive(key) {
  const day = getLog()[key];
  return Boolean(day && day.seconds > 0);
}

// Number of days in a row ending on a date.
// With "forgiveness" on, ONE missed day does not break the streak.
function runEndingOn(endDate, forgiving) {
  let run = 0;
  let misses = 0;
  for (let ago = 0; ago < 400; ago++) {
    const day = new Date(endDate);
    day.setDate(day.getDate() - ago);
    if (isActive(dateKey(day))) {
      run++;
      misses = 0;
    } else {
      misses++;
      if (!(forgiving && misses === 1)) break;
    }
  }
  return run;
}

// Today is not "missed" yet, so we start from yesterday if today is empty
function currentStreak() {
  const end = isActive(dateKey()) ? new Date() : daysAgo(1);
  return runEndingOn(end, getSettings().forgiveness);
}

function longestStreak() {
  const forgiving = getSettings().forgiveness;
  let best = 0;
  Object.keys(getLog()).forEach(key => {
    if (isActive(key)) best = Math.max(best, runEndingOn(new Date(key + "T00:00:00"), forgiving));
  });
  return best;
}

function totalSeconds() { return Object.values(getLog()).reduce((sum, day) => sum + day.seconds, 0); }
function totalPages()   { return Object.values(getLog()).reduce((sum, day) => sum + day.pages, 0); }

// "1 h 05 min" or "12 min"
function formatTime(seconds) {
  if (seconds > 0 && seconds < 60) return seconds + " s";   // less than a minute
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours ? hours + " h " + String(minutes).padStart(2, "0") + " min" : minutes + " min";
}

// Monday to Sunday of the current week
function thisWeek() {
  const names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const now = new Date();
  const mondayOffset = (now.getDay() + 6) % 7;
  return names.map((name, i) => {
    const day = new Date(now);
    day.setDate(now.getDate() - mondayOffset + i);
    return { label: name, seconds: secondsOn(day) };
  });
}

// HTML of the weekly bars (bar height = share of the daily goal)
function weekBars(shortLabels) {
  const goalSeconds = getSettings().goal * 60;
  return thisWeek().map(day => {
    const height = Math.min(100, Math.round(day.seconds / goalSeconds * 100));
    const label = shortLabels ? day.label[0] : day.label;
    return `<div class="bar" title="${Math.floor(day.seconds / 60)} min"><span style="--h:${height}%"></span>${label}</div>`;
  }).join("");
}

// Average reading time on a day when the user read
function averageSeconds() {
  const days = Object.values(getLog()).filter(day => day.seconds > 0);
  return days.length ? totalSeconds() / days.length : 0;
}

// The day with the most reading time: { key, seconds }
function bestDay() {
  let best = { key: "", seconds: 0 };
  Object.entries(getLog()).forEach(([key, day]) => {
    if (day.seconds > best.seconds) best = { key, seconds: day.seconds };
  });
  return best;
}

// Time spent on each book (top 5): [{ title, seconds }]
function timeByBook() {
  const totals = {};
  Object.values(getLog()).forEach(day => {
    Object.entries(day.books || {}).forEach(([id, seconds]) => { totals[id] = (totals[id] || 0) + seconds; });
  });
  return getBooks()
    .map(book => ({ title: book.title, seconds: totals[book.id] || 0 }))
    .filter(item => item.seconds > 0)
    .sort((a, b) => b.seconds - a.seconds)
    .slice(0, 5);
}
