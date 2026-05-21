import { createEl } from "../utils/domHelpers.js";
import { createSongList } from "./SongList.js";

/**
 * @param {{ name: string, image: string, songs: string[] }} artist
 * @returns {HTMLElement}
 */
export function createArtistCard(artist) {
  const card = createEl("article", { class: "artist-card" });

  const img = createEl("img", {
    class: "artist-card__image",
    attrs: {
      src: artist.image,
      alt: `Foto de ${artist.name}`,
      loading: "lazy",
      width: "64",
      height: "64",
    },
  });

  const body = createEl("div", { class: "artist-card__body" });
  body.append(
    createEl("h4", { class: "artist-card__name" }, artist.name),
    createSongList(artist.songs)
  );

  card.append(img, body);
  return card;
}
