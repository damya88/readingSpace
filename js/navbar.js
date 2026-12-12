/* =========================================================
   NAVBAR.JS — profile name, notifications, dropdown behaviour
   Used on every page
   ========================================================= */

// Notifications, built from what is really happening today
function renderNotifications() {
  const settings = getSettings();
  const list = document.querySelector("#notification-list");
  const badge = document.querySelector("#notification-badge");
  if (list && badge) {
    const items = [];

    if (load("quiz", {}).date !== dateKey()) {
      items.push({ href: "index.html#quiz", title: "Your word of the day is ready", text: "Take today’s 30-second quiz." });
    }
    const minutesLeft = Math.ceil(settings.goal - secondsOn(new Date()) / 60);
    if (settings.reminders && minutesLeft > 0) {
      items.push({ href: "reading.html", title: minutesLeft + " min to today’s goal", text: "A few quiet pages are waiting." });
    }
    const streak = currentStreak();
    if (streak >= 2) {
      items.push({ href: "journey.html", title: streak + " days in a row", text: "Your little leaves are growing." });
    }

    list.innerHTML = items.length
      ? items.map(i => `<li><a href="${i.href}"><strong>${esc(i.title)}</strong><span class="muted">${esc(i.text)}</span></a></li>`).join("")
      : `<li><p class="muted">You’re all caught up.</p></li>`;
    badge.textContent = items.length;
    badge.hidden = items.length === 0;
  }
}

function initNavbar() {
  // Profile name
  document.querySelectorAll(".js-profile-name").forEach(el => { el.textContent = getSettings().name || "Reader"; });
  document.querySelectorAll(".js-profile-email").forEach(el => { el.textContent = currentUser() ? currentUser().email : ""; });
  document.querySelectorAll("[data-logout]").forEach(button => button.addEventListener("click", logout));
  renderNotifications();

  // Close an open dropdown when clicking elsewhere or pressing Escape
  document.addEventListener("click", event => {
    document.querySelectorAll(".menu[open]").forEach(menu => {
      if (!menu.contains(event.target)) menu.removeAttribute("open");
    });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") document.querySelectorAll(".menu[open]").forEach(menu => menu.removeAttribute("open"));
  });
}

initNavbar();
