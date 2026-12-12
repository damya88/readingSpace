/* =========================================================
   FOOTER.JS — fills in the current year in the footer
   Used on every page
   ========================================================= */

document.querySelectorAll(".js-year").forEach(el => { el.textContent = new Date().getFullYear(); });
