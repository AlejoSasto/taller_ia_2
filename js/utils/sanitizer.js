const HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/**
 * Escapa caracteres HTML para prevenir XSS.
 * @param {string} text
 * @returns {string}
 */
export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

/**
 * Crea un nodo de texto seguro (sin interpretar HTML).
 * @param {string} text
 * @returns {Text}
 */
export function createSafeText(text) {
  return document.createTextNode(String(text));
}
