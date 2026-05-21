import { createEl } from "../utils/domHelpers.js";
import { bindSmoothScroll } from "../utils/scrollTo.js";
import { createThemeToggle } from "./ThemeToggle.js";

const NAV_ITEMS = [
  { label: "Inicio", id: "hero" },
  { label: "Géneros", id: "generos" },
  { label: "Juego", id: "juego" },
  { label: "Quiénes somos", id: "quienes-somos" },
  { label: "Autor", id: "autor" },
  { label: "Chatbot", id: "chatbot" },
];

export function createNavbar() {
  const header = createEl("header", { class: "navbar" });
  const inner = createEl("div", { class: "navbar__inner" });

  const logo = createEl(
    "a",
    {
      class: "navbar__logo",
      attrs: { href: "#hero", "data-scroll": "hero" },
    },
    ["Music AI ", createEl("span", {}, "UdeC")]
  );

  const menuBtn = createEl("button", {
    class: "navbar__toggle",
    attrs: { type: "button", "aria-label": "Abrir menú", "aria-expanded": "false" },
  }, "☰");

  const nav = createEl("nav", {
    class: "navbar__nav",
    attrs: { "aria-label": "Principal" },
  });

  NAV_ITEMS.forEach(({ label, id }) => {
    nav.appendChild(
      createEl("a", {
        class: "navbar__link",
        attrs: { href: `#${id}`, "data-scroll": id },
      }, label)
    );
  });

  const actions = createEl("div", { class: "navbar__actions" });
  actions.appendChild(createThemeToggle());

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("navbar__nav--open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll(".navbar__link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("navbar__nav--open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  inner.append(logo, menuBtn, nav, actions);
  header.appendChild(inner);
  bindSmoothScroll(header);

  return header;
}
