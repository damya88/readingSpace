/* =========================================================
   AUTH.JS — create an account, log in, log out, protect pages
   Load it FIRST on every page.

   This is a DEMO of accounts: everything is saved in the browser
   (localStorage), there is no server. A real website would do this part
   on a server. If you move to a real backend later, only this file changes.
   ========================================================= */

const USERS_KEY = "btp-users";      // the list of accounts
const SESSION_KEY = "btp-session";  // the id of the account that is logged in

// ---------- Reading and saving the accounts ----------
function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// The logged-in user, or null. We remember it so we do not search the list every time.
let userCache;

function currentUser() {
  if (userCache === undefined) {
    const id = localStorage.getItem(SESSION_KEY);
    userCache = readUsers().find(user => user.id === id) || null;
  }
  return userCache;
}

// ---------- Page addresses (the landing page is in the root, the others in html/) ----------
function pageUrl(name) {
  const inHtmlFolder = window.location.pathname.indexOf("/html/") !== -1;
  if (name === "landing") return inHtmlFolder ? "../index.html" : "index.html";
  return inHtmlFolder ? name : "html/" + name;
}

// ---------- Password ----------
// We never save the password itself, only its SHA-256 hash: a long code that
// cannot be turned back into the password. At login we hash what the user
// typed and compare the two codes.
async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer)).map(byte => byte.toString(16).padStart(2, "0")).join("");
}

// ---------- Sign up ----------
// Returns { ok: true } or { ok: false, error: "message" }
async function registerUser(name, email, password) {
  email = email.trim().toLowerCase();

  if (name.trim() === "") return { ok: false, error: "Please enter your name." };
  if (!email.includes("@") || !email.includes(".")) return { ok: false, error: "Please enter a valid email address." };
  if (password.length < 8) return { ok: false, error: "Your password needs at least 8 characters." };

  const users = readUsers();
  if (users.some(user => user.email === email)) {
    return { ok: false, error: "An account with this email already exists. Try logging in." };
  }

  let passwordHash;
  try {
    passwordHash = await hashPassword(password);
  } catch (error) {
    return { ok: false, error: "This browser cannot hash passwords here. Open the site with https." };
  }

  const user = { id: "u" + Date.now(), name: name.trim(), email: email, passwordHash: passwordHash };
  users.push(user);
  writeUsers(users);

  localStorage.setItem(SESSION_KEY, user.id);   // the new user is logged in
  userCache = undefined;
  return { ok: true };
}

// ---------- Log in ----------
async function loginUser(email, password) {
  email = email.trim().toLowerCase();
  const user = readUsers().find(u => u.email === email);

  let passwordHash = "";
  try {
    passwordHash = await hashPassword(password);
  } catch (error) {
    return { ok: false, error: "This browser cannot hash passwords here. Open the site with https." };
  }

  if (!user || user.passwordHash !== passwordHash) {
    return { ok: false, error: "Email or password is incorrect." };
  }

  localStorage.setItem(SESSION_KEY, user.id);
  userCache = undefined;
  return { ok: true };
}

// ---------- Log out and delete the account ----------
function logout() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = pageUrl("landing");
}

function deleteAccount() {
  const user = currentUser();
  if (!user) return;

  // remove everything saved for this user (their keys start with "btp-<id>-")
  const prefix = "btp-" + user.id + "-";
  Object.keys(localStorage)
    .filter(key => key.startsWith(prefix))
    .forEach(key => localStorage.removeItem(key));

  writeUsers(readUsers().filter(u => u.id !== user.id));
  logout();
}

// ---------- Protecting the pages ----------
// Each page says who may see it in its <body> tag:
//   data-access="private"  -> only logged-in users (the app)
//   data-access="guest"    -> only visitors (landing, login, register)
const access = document.body.dataset.access;

if (access === "private" && !currentUser()) {
  window.location.replace(pageUrl("login.html"));      // not logged in: go to the login page
} else if (access === "guest" && currentUser()) {
  window.location.replace(pageUrl("home.html"));       // already logged in: go to the dashboard
} else {
  document.body.classList.add("is-ready");             // allowed: show the page (CSS hides it until now)
}
