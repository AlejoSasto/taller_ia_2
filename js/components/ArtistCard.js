import { createEl } from "../utils/domHelpers.js";
import { createSongList } from "./SongList.js";

const FALLBACK_IMAGE = "/images/placeholder.svg";

/**
 * @param {{ name: string, image: string, songs: string[] }} artist
 * @returns {HTMLElement}
 */
export function createArtistCard(artist) {
  const card = createEl("article", { class: "artist-card" });

  const imageWrap = createEl("div", { class: "artist-card__image-wrap" });
  const img = createEl("img", {
    class: "artist-card__image",
    attrs: {
      src: artist.image,
      alt: `Foto de ${artist.name}`,
      loading: "lazy",
      width: "200",
      height: "200",
    },
  });
  img.addEventListener("error", () => {
    img.src = FALLBACK_IMAGE;
  });
  imageWrap.appendChild(img);

  const body = createEl("div", { class: "artist-card__body" });
  body.append(
    createEl("h4", { class: "artist-card__name" }, artist.name),
    createEl("span", { class: "artist-card__songs-label" }, "Canciones"),
    createSongList(artist.songs)
  );

  card.append(imageWrap, body);
  return card;
}
