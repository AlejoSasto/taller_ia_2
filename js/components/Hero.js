import { createEl } from "../utils/domHelpers.js";

export function createHero() {
  const section = createEl("section", {
    class: "hero",
    attrs: { id: "hero", "aria-labelledby": "hero-title" },
  });

  const container = createEl("div", { class: "container hero__content" });

  const title = createEl("h1", {
    class: "hero__title",
    attrs: { id: "hero-title" },
  });
  title.append("Tu academia de música con ", createEl("span", {}, "Inteligencia Artificial"));

  container.append(
    createEl("span", { class: "hero__badge" }, "Universidad de Cundinamarca"),
    title,
    createEl(
      "p",
      { class: "hero__subtitle" },
      "Explora géneros, conoce nuestra academia y conversa con nuestro asistente IA " +
        "especializado en música."
    ),
    createEl("a", {
      class: "hero__cta",
      attrs: { href: "#generos", "data-scroll": "generos" },
    }, "Explora géneros →")
  );

  section.appendChild(container);
  return section;
}
