# Between the Pages 

**A little reading space for people who love books but struggle to find time for them**
 
## Why I started this project

I've always enjoyed reading, but actually finding the time to sit down with a book isn't always easy. I sometimes start a book with a lot of motivation, only to leave it aside for weeks even though I enjoyed reading the first pages .

I wanted to create something that could help make reading a small part of everyday life, without turning it into another obligation and feeling overwhelmed every time i had to read something .

The idea was to build something a little like Duolingo, but for books. Not about competing with others or rushing through pages, but about building a reading habit at your own pace and include it in everyone's daily routine .

I also wanted reading to be more than just finishing a book. I wanted a place to keep new words, interesting quotes, summaries and thoughts that might otherwise be forgotten

That's how Between the Pages started

## What you can do

- **My Library** : organize books into four shelves: To Read, Currently Reading, Read and Reread
- **Reading Space** : read uploaded books, follow your progress and keep track of reading time
- **My Book Journal** : write summaries, personal thoughts and interpretations for each book
- **My Dictionary** : save new words, definitions and favourite quotes
- **Daily Quiz** : revisit some of the words you've collected
- **My Reading Journey** : follow your reading time, streaks, pages read and completed books
- **Dashboard** : get a quick overview of your reading activity and daily goal

## Built with

- HTML5
- CSS3
- JavaScript (vanilla)
- Bootstrap 5
- pdf.js for PDF text extraction
- Open Library Search API for book information
- Free Dictionary API for word definitions

## A few technical details

- Separate HTML, CSS and JavaScript files
- Browser storage with `localStorage`
- Individual reading data for each local account
- No backend or build tools required

**Note:** Accounts are part of a frontend demonstration. Data is stored locally in the browser, so it is not synchronized between devices and the authentication system is not intended for real-world production use .

## Project structure

- `index.html` landing page
- `html/` login, registration and application pages
- `css/` shared styles and page-specific stylesheets
- `js/` authentication, storage, reading features and page interactions
- `js/vendor/` PDF.js library

## How to run it

1. Clone the repository
2. Open the project folder in VS Code
3. Start a local server using Live Server
4. Open `index.html` in your browser

PDF importing requires the project to run through a local server rather than opening the HTML file directly

## What I learned

- Organizing a multi-page website
- Connecting HTML, CSS and JavaScript
- Working with browser storage
- Handling user interactions and forms
- Using external APIs
- Working with PDF files in the browser
- Building a project around an idea and gradually turning it into a functional application

## What's next

- Exploring a real backend for accounts and data synchronization
- Adding more reading statistics
- Improving the overall reading experience

*Between the Pages is a personal and project and a work in progress , as it helped me anchor the notions and concepts i learned in my web dev front end course , built around a simple idea: making a little more room for reading, one page at a time and reduce scrolling in order to invest our time in quality activities .*
