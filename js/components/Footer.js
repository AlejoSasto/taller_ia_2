import { createEl } from "../utils/domHelpers.js";
import { bindSmoothScroll } from "../utils/scrollTo.js";

const FOOTER_LINKS = [
  { label: "Inicio", id: "hero" },
  { label: "Géneros", id: "generos" },
  { label: "Juego", id: "juego" },
  { label: "Quiénes somos", id: "quienes-somos" },
  { label: "Autor", id: "autor" },
];

export function createFooter() {
  const footer = createEl("footer", { class: "footer" });
  const inner = createEl("div", { class: "container footer__inner" });

  const brandBlock = createEl("div", { class: "footer__brand-block" });
  brandBlock.append(
    createEl("p", { class: "footer__brand" }, ["Music AI ", createEl("span", {}, "UdeC")]),
    createEl(
      "p",
      { class: "footer__text" },
      "Academia de música con inteligencia artificial — Universidad de Cundinamarca."
    )
  );

  const linksBlock = createEl("div", { class: "footer__links" });
  linksBlock.append(createEl("p", { class: "footer__links-title" }, "Navegación"));
  FOOTER_LINKS.forEach(({ label, id }) => {
    linksBlock.appendChild(
      createEl("a", {
        class: "footer__link",
        attrs: { href: `#${id}`, "data-scroll": id },
      }, label)
    );
  });

  const year = new Date().getFullYear();
  inner.append(
    brandBlock,
    linksBlock,
    createEl("p", { class: "footer__bottom" }, `© ${year} Music AI UdeC. Todos los derechos reservados.`)
  );

  footer.appendChild(inner);
  bindSmoothScroll(footer);
  return footer;
}
