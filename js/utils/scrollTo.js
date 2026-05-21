/**
 * Desplazamiento suave hacia un elemento por selector o id.
 * @param {string} targetId - Id sin # (ej. "generos")
 */
export function scrollToSection(targetId) {
  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Enlaza scroll suave a enlaces con data-scroll.
 * @param {ParentNode} container
 */
export function bindSmoothScroll(container = document) {
  container.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("data-scroll");
      if (target) {
        scrollToSection(target.replace(/^#/, ""));
      }
    });
  });
}
