/* =========================================================
   LOGIN.JS — the log in form. Used by: login.html
   ========================================================= */

const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();   // stop the page from reloading

  const email = loginForm.elements.email.value;
  const password = loginForm.elements.password.value;

  loginMessage.textContent = "Checking…";
  const result = await loginUser(email, password);

  if (result.ok) {
    window.location.href = "home.html";      // success: open the dashboard
  } else {
    loginMessage.textContent = result.error;  // failure: show why
  }
});
