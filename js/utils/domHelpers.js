/**
 * Crea un elemento DOM con atributos, clases y contenido.
 * @param {string} tag
 * @param {Object} [options]
 * @param {string} [options.class]
 * @param {Object} [options.attrs]
 * @param {string|HTMLElement|HTMLElement[]} [content]
 * @returns {HTMLElement}
 */
export function createEl(tag, options = {}, content) {
  const el = document.createElement(tag);

  if (options.class) {
    el.className = options.class;
  }

  if (options.attrs) {
    Object.entries(options.attrs).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        el.setAttribute(key, String(value));
      }
    });
  }

  if (content !== undefined && content !== null) {
    appendContent(el, content);
  }

  return el;
}

function appendContent(el, content) {
  if (Array.isArray(content)) {
    content.forEach((child) => appendContent(el, child));
    return;
  }

  if (content instanceof HTMLElement) {
    el.appendChild(content);
    return;
  }

  el.appendChild(document.createTextNode(String(content)));
}

/**
 * @param {string} selector
 * @param {ParentNode} [parent]
 * @returns {Element|null}
 */
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}

/**
 * @param {string} selector
 * @param {ParentNode} [parent]
 * @returns {NodeListOf<Element>}
 */
export function qsAll(selector, parent = document) {
  return parent.querySelectorAll(selector);
}
