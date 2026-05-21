import { createEl } from "../utils/domHelpers.js";

/**
 * @param {string[]} songs
 * @returns {HTMLElement}
 */
export function createSongList(songs) {
  const list = createEl("ul", { class: "song-list" });

  songs.forEach((song) => {
    list.appendChild(createEl("li", { class: "song-list__item" }, song));
  });

  return list;
}
