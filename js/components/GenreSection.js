import { createEl } from "../utils/domHelpers.js";
import { genres } from "../data/genres.js";
import { createGenreCard } from "./GenreCard.js";

export function createGenreSection() {
  const section = createEl("section", {
    class: "section",
    attrs: { id: "generos", "aria-labelledby": "generos-title" },
  });

  const container = createEl("div", { class: "container" });

  container.append(
    createEl("h2", {
      class: "section__title",
      attrs: { id: "generos-title" },
    }, "Géneros musicales"),
    createEl(
      "p",
      { class: "section__subtitle" },
      "Descubre artistas y canciones representativas de cada género. " +
        "Haz clic en una tarjeta para expandir."
    )
  );

  const grid = createEl("div", { class: "grid grid--genres" });
  genres.forEach((genre) => {
    grid.appendChild(createGenreCard(genre));
  });

  container.appendChild(grid);
  section.appendChild(container);
  return section;
}
