import { createEl } from "../utils/domHelpers.js";
import { createArtistCard } from "./ArtistCard.js";

/**
 * @param {{ id: string, name: string, description: string, icon: string, artists: object[] }} genre
 * @returns {HTMLElement}
 */
export function createGenreCard(genre) {
  const card = createEl("article", {
    class: "genre-card",
    attrs: { "data-genre-id": genre.id },
  });

  const header = createEl("button", {
    class: "genre-card__header",
    attrs: {
      type: "button",
      "aria-expanded": "false",
      "aria-controls": `genre-body-${genre.id}`,
    },
  });

  const artistCount = genre.artists.length;

  header.append(
    createEl("div", { class: "genre-card__icon" }, genre.icon),
    createEl("div", { class: "genre-card__info" }, [
      createEl("h3", { class: "genre-card__title" }, genre.name),
      createEl("p", { class: "genre-card__desc" }, genre.description),
    ]),
    createEl("span", { class: "genre-card__meta" }, [
      `${artistCount} artistas `,
      createEl("span", { class: "genre-card__chevron" }, "▼"),
    ])
  );

  const body = createEl("div", {
    class: "genre-card__body",
    attrs: { id: `genre-body-${genre.id}` },
  });

  body.appendChild(
    createEl("p", { class: "genre-card__artists-label" }, "Artistas destacados")
  );

  const grid = createEl("div", { class: "grid grid--artists" });
  genre.artists.forEach((artist) => {
    grid.appendChild(createArtistCard(artist));
  });
  body.appendChild(grid);

  header.addEventListener("click", () => {
    const wasExpanded = card.classList.contains("genre-card--expanded");
    const grid = card.closest(".grid--genres");

    grid?.querySelectorAll(".genre-card--expanded").forEach((other) => {
      other.classList.remove("genre-card--expanded");
      other
        .querySelector(".genre-card__header")
        ?.setAttribute("aria-expanded", "false");
    });

    if (!wasExpanded) {
      card.classList.add("genre-card--expanded");
      header.setAttribute("aria-expanded", "true");
    }
  });

  card.append(header, body);
  return card;
}
