import { createEl } from "../utils/domHelpers.js";
import { genres } from "../data/genres.js";
import {
  buildQuestionPool,
  buildAnswerOptions,
  pickQuestion,
} from "../utils/gameHelpers.js";

export function createMusicGameSection() {
  const pool = buildQuestionPool(genres);
  let selectedGenreId = "";
  let currentQuestion = pickQuestion(pool, selectedGenreId);
  let score = 0;
  let round = 0;
  let answered = false;

  const section = createEl("section", {
    class: "section music-game-section",
    attrs: { id: "juego", "aria-labelledby": "juego-title" },
  });

  const container = createEl("div", { class: "container" });
  container.append(
    createEl("h2", {
      class: "section__title",
      attrs: { id: "juego-title" },
    }, "Adivina el artista"),
    createEl(
      "p",
      { class: "section__subtitle" },
      "Lee el nombre de la canción, elige el género y adivina quién la canta."
    )
  );

  const game = createEl("div", { class: "music-game" });

  const scoreValue = createEl("span", { class: "music-game__score-value" }, "0");
  const scoreBox = createEl("div", { class: "music-game__score" }, [
    "Puntuación: ",
    scoreValue,
  ]);

  const genreSelect = createEl("select", {
    class: "music-game__select",
    attrs: { "aria-label": "Filtrar por género" },
  });
  genreSelect.appendChild(
    createEl("option", { attrs: { value: "" } }, "Todos los géneros")
  );
  genres.forEach((g) => {
    genreSelect.appendChild(
      createEl("option", { attrs: { value: g.id } }, `${g.icon} ${g.name}`)
    );
  });

  const toolbar = createEl("div", { class: "music-game__toolbar" }, [
    createEl("div", { class: "music-game__filter" }, [
      createEl("label", { attrs: { for: "game-genre-filter" } }, "Género"),
      genreSelect,
    ]),
    scoreBox,
  ]);
  genreSelect.id = "game-genre-filter";

  const genreBadge = createEl("span", { class: "music-game__genre-badge" }, "");
  const songEl = createEl("p", { class: "music-game__song" }, "");
  const card = createEl("div", { class: "music-game__card" }, [
    genreBadge,
    createEl("p", { class: "music-game__prompt" }, "¿Quién canta esta canción?"),
    songEl,
    createEl("p", { class: "music-game__hint" }, "Elige una de las opciones"),
  ]);

  const optionsGrid = createEl("div", {
    class: "music-game__options",
    attrs: { role: "group", "aria-label": "Opciones de artista" },
  });

  const feedback = createEl("p", {
    class: "music-game__feedback",
    attrs: { "aria-live": "polite" },
  });

  const nextBtn = createEl("button", {
    class: "music-game__btn music-game__btn--primary",
    attrs: { type: "button" },
  }, "Siguiente canción");

  const resetBtn = createEl("button", {
    class: "music-game__btn music-game__btn--secondary",
    attrs: { type: "button" },
  }, "Reiniciar");

  const actions = createEl("div", { class: "music-game__actions" }, [
    nextBtn,
    resetBtn,
  ]);

  function updateScoreDisplay() {
    scoreValue.textContent = String(score);
  }

  function renderQuestion() {
    if (!currentQuestion) {
      songEl.textContent = "No hay canciones para este género.";
      genreBadge.textContent = "";
      optionsGrid.replaceChildren();
      nextBtn.disabled = true;
      return;
    }

    answered = false;
    genreBadge.textContent = `${currentQuestion.genreIcon} ${currentQuestion.genreName}`;
    songEl.textContent = `«${currentQuestion.song}»`;
    feedback.textContent = "";
    feedback.className = "music-game__feedback";
    nextBtn.disabled = true;

    const options = buildAnswerOptions(currentQuestion, genres);
    optionsGrid.replaceChildren();

    options.forEach((artistName) => {
      const btn = createEl("button", {
        class: "music-game__option",
        attrs: { type: "button" },
      }, artistName);

      btn.addEventListener("click", () => handleAnswer(btn, artistName));
      optionsGrid.appendChild(btn);
    });
  }

  function handleAnswer(button, chosen) {
    if (answered || !currentQuestion) return;
    answered = true;

    const correct = chosen === currentQuestion.artist;
    round += 1;

    if (correct) {
      score += 1;
      updateScoreDisplay();
      feedback.textContent = "¡Correcto! 🎉";
      feedback.className = "music-game__feedback music-game__feedback--success";
      button.classList.add("music-game__option--correct");
    } else {
      feedback.textContent = `Incorrecto. Era ${currentQuestion.artist}.`;
      feedback.className = "music-game__feedback music-game__feedback--error";
      button.classList.add("music-game__option--wrong");
    }

    optionsGrid.querySelectorAll(".music-game__option").forEach((opt) => {
      opt.disabled = true;
      const name = opt.textContent;
      if (name === currentQuestion.artist && !opt.classList.contains("music-game__option--correct")) {
        opt.classList.add("music-game__option--missed");
      }
    });

    nextBtn.disabled = false;
  }

  function loadNextQuestion() {
    currentQuestion = pickQuestion(pool, selectedGenreId, currentQuestion);
    renderQuestion();
  }

  function resetGame() {
    score = 0;
    round = 0;
    updateScoreDisplay();
    currentQuestion = pickQuestion(pool, selectedGenreId);
    renderQuestion();
  }

  genreSelect.addEventListener("change", () => {
    selectedGenreId = genreSelect.value;
    resetGame();
  });

  nextBtn.addEventListener("click", loadNextQuestion);
  resetBtn.addEventListener("click", resetGame);

  game.append(toolbar, card, optionsGrid, feedback, actions);
  container.appendChild(game);
  section.appendChild(container);

  updateScoreDisplay();
  renderQuestion();

  return section;
}
