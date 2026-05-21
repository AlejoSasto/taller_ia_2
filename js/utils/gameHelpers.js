/**
 * Construye el banco de preguntas desde los géneros.
 * @param {import("../data/genres.js").genres} genresList
 * @returns {Array<{ genreId: string, genreName: string, genreIcon: string, song: string, artist: string }>}
 */
export function buildQuestionPool(genresList) {
  const pool = [];
  genresList.forEach((genre) => {
    genre.artists.forEach((a) => {
      a.songs.forEach((song) => {
        pool.push({
          genreId: genre.id,
          genreName: genre.name,
          genreIcon: genre.icon,
          song,
          artist: a.name,
        });
      });
    });
  });
  return pool;
}

/**
 * @template T
 * @param {T[]} array
 * @returns {T}
 */
export function pickRandom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Mezcla un arreglo (Fisher-Yates).
 * @template T
 * @param {T[]} array
 * @returns {T[]}
 */
export function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Opciones de respuesta: artista correcto + distractores del mismo género.
 * @param {{ artist: string, genreId: string }} question
 * @param {import("../data/genres.js").genres} genresList
 * @param {number} [optionCount=4]
 * @returns {string[]}
 */
export function buildAnswerOptions(question, genresList, optionCount = 4) {
  const genre = genresList.find((g) => g.id === question.genreId);
  if (!genre) return [question.artist];

  const allNames = genre.artists.map((a) => a.name);
  const wrong = allNames.filter((name) => name !== question.artist);

  if (wrong.length < optionCount - 1) {
    return shuffle(allNames).slice(0, Math.min(optionCount, allNames.length));
  }

  const distractors = shuffle(wrong).slice(0, optionCount - 1);
  return shuffle([question.artist, ...distractors]);
}

/**
 * @param {ReturnType<typeof buildQuestionPool>} pool
 * @param {string} [genreId] - vacío = todos los géneros
 * @param {ReturnType<typeof buildQuestionPool>[number] | null} [exclude]
 */
export function pickQuestion(pool, genreId, exclude = null) {
  let filtered = genreId
    ? pool.filter((q) => q.genreId === genreId)
    : pool;

  if (exclude) {
    const without = filtered.filter(
      (q) => !(q.song === exclude.song && q.artist === exclude.artist)
    );
    if (without.length > 0) filtered = without;
  }

  if (filtered.length === 0) return null;
  return pickRandom(filtered);
}
