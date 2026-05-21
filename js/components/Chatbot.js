import { createEl } from "../utils/domHelpers.js";
import { createSafeText } from "../utils/sanitizer.js";
import { ENV } from "../config/env.js";
import { askGemini, GeminiApiError } from "../services/geminiService.js";

const WELCOME =
  "¡Hola! Soy el asistente de Music AI UdeC. Pregúntame sobre la academia, " +
  "los géneros musicales, artistas, canciones o el autor de esta página.";

const CONFIG_MSG =
  "El chatbot requiere configurar VITE_GEMINI_API_KEY en el archivo .env. " +
  "Copia .env.example y agrega tu API key de Google AI Studio.";

/**
 * @returns {HTMLElement}
 */
export function createChatbot() {
  const anchor = createEl("div", {
    class: "chatbot-anchor",
    attrs: { id: "chatbot" },
  });

  const wrapper = createEl("div", { class: "chatbot" });

  const panel = createEl("div", {
    class: "chatbot__panel",
    attrs: { role: "dialog", "aria-label": "Asistente Music AI UdeC" },
  });

  const messagesEl = createEl("div", {
    class: "chatbot__messages",
    attrs: { "aria-live": "polite" },
  });

  const form = createEl("form", { class: "chatbot__form" });
  const input = createEl("input", {
    class: "chatbot__input",
    attrs: {
      type: "text",
      placeholder: "Escribe tu pregunta...",
      "aria-label": "Mensaje para el asistente",
      maxlength: "500",
      autocomplete: "off",
    },
  });
  const sendBtn = createEl("button", {
    class: "chatbot__send",
    attrs: { type: "submit" },
  }, "Enviar");

  form.append(input, sendBtn);

  panel.append(
    createEl("div", { class: "chatbot__header" }, [
      createEl("span", { class: "chatbot__header-title" }, "Asistente IA"),
      createEl("button", {
        class: "chatbot__close",
        attrs: { type: "button", "aria-label": "Cerrar chat" },
      }, "×"),
    ]),
    messagesEl,
    form
  );

  const fab = createEl("button", {
    class: "chatbot__fab",
    attrs: { type: "button", "aria-label": "Abrir asistente IA" },
  }, "💬");

  /** @type {Array<{role: string, parts: Array<{text: string}>}>} */
  let history = [];
  let isLoading = false;

  function addMessage(text, type) {
    const msg = createEl("div", { class: `chatbot__message chatbot__message--${type}` });
    msg.appendChild(createSafeText(text));
    messagesEl.appendChild(msg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return msg;
  }

  function setTyping(show) {
    const existing = panel.querySelector(".chatbot__typing");
    if (existing) existing.remove();
    if (show) {
      messagesEl.appendChild(
        createEl("div", { class: "chatbot__typing" }, "Escribiendo...")
      );
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  function openPanel() {
    panel.classList.add("chatbot__panel--open");
    if (messagesEl.childElementCount === 0) {
      addMessage(WELCOME, "bot");
      if (!ENV.isConfigured()) {
        addMessage(CONFIG_MSG, "error");
      }
    }
    input.focus();
  }

  function closePanel() {
    panel.classList.remove("chatbot__panel--open");
  }

  fab.addEventListener("click", () => {
    if (panel.classList.contains("chatbot__panel--open")) {
      closePanel();
    } else {
      openPanel();
    }
  });

  panel.querySelector(".chatbot__close").addEventListener("click", closePanel);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || isLoading) return;

    addMessage(text, "user");
    input.value = "";

    if (!ENV.isConfigured()) {
      addMessage(CONFIG_MSG, "error");
      return;
    }

    isLoading = true;
    sendBtn.disabled = true;
    setTyping(true);

    try {
      const reply = await askGemini(text, history);
      setTyping(false);
      addMessage(reply, "bot");
      history.push(
        { role: "user", parts: [{ text }] },
        { role: "model", parts: [{ text: reply }] }
      );
    } catch (err) {
      setTyping(false);
      const message =
        err instanceof GeminiApiError
          ? err.userMessage
          : "No pude conectar con el asistente. Verifica tu API key y conexión.";
      addMessage(message, "error");
    } finally {
      isLoading = false;
      sendBtn.disabled = false;
      input.focus();
    }
  });

  wrapper.append(panel, fab);
  anchor.appendChild(wrapper);
  return anchor;
}
