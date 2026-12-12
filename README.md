<<<<<<< HEAD
# Between the Pages

**A cozy reading-habit web app, like Duolingo but for books.** It helps people who love reading but
struggle to find time: a gentle daily goal, a streak that forgives a missed day, a journal for every
book, and a dictionary of the words and quotes collected along the way.

Built with plain **HTML5, CSS3 and vanilla JavaScript** (no framework, no build step, no backend).

## Two interfaces

- **Visitors (not logged in):** a public landing page that presents the service, plus sign up and log in pages.
- **Members (logged in):** the app, with a dashboard that shows reading time, streaks, pages, books completed,
  weekly activity, time per book, a daily word quiz and a quote of the day.

Pages marked `data-access="private"` redirect to the login page when nobody is logged in, and pages marked
`data-access="guest"` redirect members to their dashboard (see `js/auth.js`).

## Features

| Area | What it does |
|------|--------------|
| **Accounts** | Sign up, log in, log out, delete account. Each account has its own separate data |
| **Reading Space** | Page-by-page reading (buttons and arrow keys), progress bar, session timer, finish a book, change shelf |
| **Library** | Four shelves, clickable books, add a book by searching online, or from a `.txt` file, a PDF or pasted text |
| **Journal** | One notebook per book, saved as you type; words and quotes go into the dictionary |
| **My Dictionary** | Add, search and delete words and quotes; look up a definition online |
| **Daily quiz** | A multiple-choice question on one of your own saved words |
| **Dashboard and Journey** | Streaks, reading time, pages and books completed, computed from real reading |
| **Settings** | Name, daily goal, gentle options, sample history for demonstration, reset |

## How reading time is counted

Time is counted second by second while a book is open in the Reading Space, the page is visible and the
session is not paused. Days run from midnight to midnight in the visitor's time zone, and any day with
reading counts toward the streak. One missed day can be forgiven (an option in Settings).

## Data, APIs and libraries

- **Open Library Search API**: book search, authors and covers
- **Free Dictionary API**: definitions, parts of speech and examples
- **pdf.js** (Apache-2.0, stored in `js/vendor/`): text extraction from PDFs, no CDN needed
- **`localStorage`**: all accounts and personal data stay in the visitor's browser

## Important note about accounts

Accounts are a **front-end demonstration**: they are stored in the browser and there is no server.
Passwords are not saved as typed: only their SHA-256 hash is kept. This is **not** secure authentication
for real users (a real site checks passwords on a server, with salting and rate limiting). A production
version would replace the functions in `js/auth.js` with calls to a backend; the rest of the app would not change.

## Project structure

```
between-the-pages/
├── index.html              public landing page
├── html/                   login, register + the app pages
├── css/                    base.css (shared) + one CSS file per page
└── js/
    ├── auth.js             accounts and page protection
    ├── data.js  storage.js  books.js  stats.js     shared data and logic
    ├── navbar.js  footer.js                        shared interface
    ├── importer.js  booksearch.js  wordlookup.js   files and online services
    ├── login.js  register.js                       public pages
    ├── home.js  quiz.js  library.js  reading.js  journal.js  dictionary.js  journey.js  settings.js
    └── vendor/             pdf.js
```

## Run it

PDF import needs the site to be served over HTTP (it cannot work when a file is opened by double-click):

- **VS Code:** install the "Live Server" extension, then right-click `index.html` > Open with Live Server
- **GitHub Pages:** Settings > Pages > branch `main`, folder `/ (root)`

## Limitations

- Data is saved per browser and device (no server, no sync).
- The sample books contain short public-domain excerpts; a full book needs a text or PDF upload.
- Scanned PDFs without selectable text cannot be read.

## Possible next steps

- A real backend for accounts and sync (for example Supabase or Firebase)
- Charts over several months, automated tests
=======
# readingSpace
>>>>>>> 2e5c1d284dfb57a4a4045a872996457f0e564572
