import { describe, it, expect } from "vitest";
import {
  buildQuestionPool,
  buildAnswerOptions,
  pickQuestion,
  shuffle,
} from "./gameHelpers.js";
import { genres } from "../data/genres.js";

describe("gameHelpers", () => {
  const pool = buildQuestionPool(genres);

  it("genera preguntas para cada canción", () => {
    expect(pool.length).toBe(75);
    expect(pool[0]).toMatchObject({
      genreId: expect.any(String),
      song: expect.any(String),
      artist: expect.any(String),
    });
  });

  it("buildAnswerOptions incluye al artista correcto", () => {
    const q = pool[0];
    const options = buildAnswerOptions(q, genres);
    expect(options).toContain(q.artist);
    expect(options.length).toBe(4);
    expect(new Set(options).size).toBe(4);
  });

  it("pickQuestion filtra por género", () => {
    const q = pickQuestion(pool, "bachata");
    expect(q?.genreId).toBe("bachata");
  });

  it("shuffle no pierde elementos", () => {
    const arr = [1, 2, 3, 4];
    const shuffled = shuffle(arr);
    expect(shuffled.sort()).toEqual(arr.sort());
  });
});
