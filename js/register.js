/* =========================================================
   REGISTER.JS — the sign up form. Used by: register.html
   ========================================================= */

const registerForm = document.querySelector("#register-form");
const registerMessage = document.querySelector("#register-message");

registerForm.addEventListener("submit", async event => {
  event.preventDefault();
  const f = registerForm.elements;

  if (f.password.value !== f.confirm.value) {
    registerMessage.textContent = "The two passwords do not match.";
    return;
  }
  registerMessage.textContent = "Creating your account…";
  const result = await registerUser(f.name.value, f.email.value, f.password.value);
  if (!result.ok) {
    registerMessage.textContent = result.error;
    return;
  }
  save("settings", { name: f.name.value.trim(), goal: Number(f.goal.value), reminders: true, forgiveness: true });
  window.location.href = "home.html";
});
