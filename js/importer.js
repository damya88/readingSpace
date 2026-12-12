/* =========================================================
   IMPORTER.JS — turns a .txt file, a PDF or pasted text into pages
   Used by: Library (add a book) and Reading Space (add the text)
   The PDF reader (pdf.js) is stored in js/vendor/, so it works without a CDN.
   ========================================================= */

const importerBase = document.currentScript.src;   // where this file lives, to find js/vendor/

// Cut a long text into pages of about 1100 characters
function splitIntoPages(text, size = 1100) {
  const pieces = text.replace(/\r/g, "").split(/\n/).map(p => p.trim()).filter(Boolean);
  const pages = [];
  let current = "";
  pieces.forEach(piece => {
    if (current && (current + piece).length > size) {
      pages.push(current);
      current = piece;
    } else {
      current = current ? current + "\n\n" + piece : piece;
    }
  });
  if (current) pages.push(current);
  return pages;
}

// PDF: one reader page per PDF page
async function readPdf(file) {
  if (window.location.protocol === "file:") {
    throw new Error("PDF import needs the site to run on a web server (GitHub Pages, or “Live Server” in VS Code), not opened by double-click.");
  }
  const pdfjsLib = await import(new URL("vendor/pdf.min.mjs", importerBase).href);
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("vendor/pdf.worker.min.mjs", importerBase).href;

  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages = [];
  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number);
    const content = await page.getTextContent();
    const text = content.items.map(item => item.str).join(" ").replace(/\s+/g, " ").trim();
    if (text) pages.push(text);
  }
  if (pages.length === 0) throw new Error("This PDF has no selectable text (it may be a scan).");
  return pages;
}

// Read a file chosen by the user: returns a list of pages
async function readFile(file) {
  if (file.name.toLowerCase().endsWith(".pdf")) return readPdf(file);
  return splitIntoPages(await file.text());
}

// Message shown when reading fails: says WHY, and logs the technical error
function importErrorMessage(error) {
  console.error(error);
  return "Sorry, I couldn’t read this file. " + (error && error.message ? error.message : "Try a .txt file or paste the text.");
}
