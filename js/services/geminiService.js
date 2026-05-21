import { ENV } from "../config/env.js";
import { KNOWLEDGE_BASE, SYSTEM_PROMPT } from "../data/knowledge-base.js";
import { GeminiApiError, parseGeminiApiError } from "./geminiErrors.js";

const BASE_URL =
  "https://generativelanguage.googleapis.com/v1beta/models";

const SYSTEM_INSTRUCTION = `${SYSTEM_PROMPT}\n\n${KNOWLEDGE_BASE}`;

/**
 * @param {string} userMessage
 * @param {Array<{role: string, parts: Array<{text: string}>}>} history
 * @returns {Promise<string>}
 */
export async function askGemini(userMessage, history = []) {
  const url = `${BASE_URL}/${ENV.GEMINI_MODEL}:generateContent`;

  const contents = [
    ...history,
    {
      role: "user",
      parts: [{ text: userMessage }],
    },
  ];

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-goog-api-key": ENV.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }],
      },
      contents,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw parseGeminiApiError(response.status, errText);
  }

  const data = await response.json();
  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text ??
    "Lo siento, no pude generar una respuesta."
  );
}

export { GeminiApiError };
