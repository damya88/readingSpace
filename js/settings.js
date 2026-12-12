/* =========================================================
   SETTINGS.JS — name, daily goal, gentle options, reset
   Used by: settings.html
   ========================================================= */

function initSettings() {
  const form = document.querySelector("#settings-form");
  const message = document.querySelector("#settings-message");
  const f = form.elements;

  // Show the saved settings
  const settings = getSettings();
  f.name.value = settings.name;
  f.goal.value = String(settings.goal);
  f.reminders.checked = settings.reminders;
  f.forgiveness.checked = settings.forgiveness;

  form.addEventListener("submit", event => {
    event.preventDefault();
    save("settings", {
      name: f.name.value.trim() || currentUser().name,
      goal: Number(f.goal.value),
      reminders: f.reminders.checked,
      forgiveness: f.forgiveness.checked
    });
    message.textContent = "Saved ✓";
    document.querySelectorAll(".js-profile-name").forEach(el => { el.textContent = getSettings().name || "Reader"; });
    renderNotifications();
  });

  // Demo: sample reading days, so the statistics can be seen right away
  document.querySelector("#load-demo").addEventListener("click", () => {
    if (!confirm("Add about three weeks of sample reading days? Your own reading days are kept.")) return;
    loadDemoHistory();
    message.textContent = "Sample history added ✓";
    renderNotifications();
  });

  // Erase everything saved by this site and go back to the sample library
  document.querySelector("#reset-data").addEventListener("click", () => {
    if (!confirm("Erase your books, words, quotes, journal and reading history, and restore the starter library? Your account stays.")) return;
    Object.keys(localStorage).filter(key => key.startsWith(userPrefix())).forEach(key => localStorage.removeItem(key));
    window.location.reload();
  });
}

initSettings();

// (account buttons)
document.querySelector("#delete-account").addEventListener("click", () => {
  if (confirm("Delete your account and everything saved in it? This cannot be undone.")) deleteAccount();
});
