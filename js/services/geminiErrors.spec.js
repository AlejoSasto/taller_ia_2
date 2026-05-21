import { describe, it, expect } from "vitest";
import { parseGeminiApiError } from "./geminiErrors.js";

describe("parseGeminiApiError", () => {
  it("devuelve mensaje claro para error 429 (cuota)", () => {
    const body = JSON.stringify({
      error: {
        code: 429,
        message:
          "Quota exceeded. Please retry in 30.5s.",
        status: "RESOURCE_EXHAUSTED",
        details: [
          {
            "@type": "type.googleapis.com/google.rpc.QuotaFailure",
            violations: [
              {
                quotaDimensions: { model: "gemini-3.5-flash" },
              },
            ],
          },
          {
            "@type": "type.googleapis.com/google.rpc.RetryInfo",
            retryDelay: "30s",
          },
        ],
      },
    });

    const err = parseGeminiApiError(429, body);
    expect(err.status).toBe(429);
    expect(err.userMessage).toContain("Límite de uso");
    expect(err.userMessage).toContain("gemini-3.5-flash");
    expect(err.userMessage).toContain("30");
  });

  it("devuelve mensaje para API key inválida (403)", () => {
    const err = parseGeminiApiError(403, "{}");
    expect(err.userMessage).toContain("API key");
  });
});
