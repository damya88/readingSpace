/* =========================================================
   QUIZ.JS — word-of-the-day quiz (multiple choice)
   The words come from "My Dictionary". Used by: index.html
   ========================================================= */

function initQuiz() {
  const box = document.querySelector("#quiz");
  const words = getWords();

  if (words.length === 0) {
    box.innerHTML = `<p class="muted">Save a word in <a href="dictionary.html">My Dictionary</a> to unlock your daily quiz.</p>`;
    return;
  }

  let index = todayNumber % words.length;   // today's word

  function showQuestion() {
    const current = words[index];

    // 1 right answer + 3 wrong ones
    const wrongAnswers = shuffle(words.map(w => w.definition).concat(wrongDefinitions))
      .filter(definition => definition !== current.definition)
      .slice(0, 3);
    const options = shuffle([current.definition].concat(wrongAnswers));

    box.innerHTML = `
      <p class="quiz__label">${current.book ? "From " + esc(current.book) : "From your dictionary"}</p>
      <h3>What does <em>${esc(current.word)}</em> mean?</h3>
      <div class="quiz__options">
        ${options.map(option => `<button class="quiz__option" type="button">${esc(option)}</button>`).join("")}
      </div>
      <p class="quiz__result" role="status"></p>
      <button class="button button--small quiz__next" type="button" hidden>Another word</button>`;

    const buttons = box.querySelectorAll(".quiz__option");
    const result = box.querySelector(".quiz__result");
    const nextButton = box.querySelector(".quiz__next");

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        const isRight = button.textContent === current.definition;

        buttons.forEach(b => {
          b.disabled = true;
          if (b.textContent === current.definition) b.classList.add("is-correct");
        });
        if (!isRight) button.classList.add("is-wrong");

        result.textContent = (isRight ? "Lovely, that’s it! " : "Almost, and now you know. ")
          + "“" + current.word + "” means " + current.definition + "."
          + (current.example ? " Example: “" + current.example + "”" : "");
        nextButton.hidden = false;

        save("quiz", { date: dateKey(), correct: isRight, word: current.word });   // today's quiz is done
        renderNotifications();                                                      // refresh the bell
      });
    });

    nextButton.addEventListener("click", () => {
      index = (index + 1) % words.length;
      showQuestion();
    });
  }

  showQuestion();
}

initQuiz();
