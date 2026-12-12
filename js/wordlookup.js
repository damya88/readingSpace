/* =========================================================
   WORDLOOKUP.JS — finds a definition online (Free Dictionary API)
   Fills the "Add a word" form; the user can edit before saving.
   Used by: dictionary.html
   ========================================================= */

const partsOfSpeech = { noun: "(n.)", verb: "(v.)", adjective: "(adj.)", adverb: "(adv.)" };

// Returns { type, definition, example }, or null if the word is not found
async function lookUpWord(word) {
  const response = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word));
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Lookup failed");

  const entry = (await response.json())[0];
  const meaning = entry.meanings[0];
  const definition = meaning.definitions[0];
  return {
    type: partsOfSpeech[meaning.partOfSpeech] || "(" + meaning.partOfSpeech + ")",
    definition: definition.definition,
    example: definition.example || ""
  };
}

function initWordLookup() {
  const form = document.querySelector("#word-form");
  const message = document.querySelector("#lookup-message");

  document.querySelector("#lookup-word").addEventListener("click", async () => {
    const word = form.elements.word.value.trim();
    if (!word) { message.textContent = "Type a word first."; return; }

    message.textContent = "Looking it up…";
    try {
      const result = await lookUpWord(word);
      if (!result) { message.textContent = "No definition found. You can write your own."; return; }
      form.elements.definition.value = result.definition;
      form.elements.example.value = result.example;
      form.elements.type.value = result.type;
      message.textContent = "Definition found. You can edit it before saving.";
    } catch (error) {
      message.textContent = "Couldn’t reach the dictionary service. You can write the definition yourself.";
    }
  });
}

initWordLookup();
