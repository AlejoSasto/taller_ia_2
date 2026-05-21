import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("../config/env.js", () => ({
  ENV: {
    GEMINI_API_KEY: "test-key",
    GEMINI_MODEL: "gemini-2.0-flash",
  },
}));

vi.mock("../data/knowledge-base.js", () => ({
  SYSTEM_PROMPT: "Test system prompt",
  KNOWLEDGE_BASE: "Test knowledge base",
}));

import { askGemini } from "./geminiService.js";
import { GeminiApiError } from "./geminiErrors.js";

describe("askGemini", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("retorna texto de la respuesta exitosa con systemInstruction", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [{ text: "Respuesta de prueba" }],
            },
          },
        ],
      }),
    });

    const result = await askGemini("¿Qué es bachata?");
    expect(result).toBe("Respuesta de prueba");

    const [, options] = fetch.mock.calls[0];
    const body = JSON.parse(options.body);
    expect(body.systemInstruction.parts[0].text).toContain("Test system prompt");
    expect(body.contents.at(-1).parts[0].text).toBe("¿Qué es bachata?");
  });

  it("lanza GeminiApiError cuando la API responde 429", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 429,
      text: async () =>
        JSON.stringify({
          error: {
            message: "Quota exceeded",
            details: [
              {
                "@type": "type.googleapis.com/google.rpc.RetryInfo",
                retryDelay: "30s",
              },
            ],
          },
        }),
    });

    await expect(askGemini("hola")).rejects.toMatchObject({
      name: "GeminiApiError",
      status: 429,
    });
  });

  it("retorna mensaje por defecto si no hay candidatos", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ candidates: [] }),
    });

    const result = await askGemini("hola");
    expect(result).toBe("Lo siento, no pude generar una respuesta.");
  });
});
