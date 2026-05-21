import { createEl } from "../utils/domHelpers.js";
import { about } from "../data/about.js";

export function createAboutSection() {
  const section = createEl("section", {
    class: "section about-section",
    attrs: { id: "quienes-somos", "aria-labelledby": "about-title" },
  });

  const container = createEl("div", { class: "container" });

  container.append(
    createEl("h2", {
      class: "section__title",
      attrs: { id: "about-title" },
    }, "¿Quiénes somos?"),
    createEl("p", { class: "section__subtitle" }, about.description)
  );

  const grid = createEl("div", { class: "about-section__grid" });

  grid.append(
    createAboutCard("Misión", about.mission),
    createAboutCard("Visión", about.vision),
    createAboutCard("Valores", about.values.join(", ")),
    createProgramsCard()
  );

  const contactCard = createEl("div", { class: "about-card" });
  contactCard.append(
    createEl("h3", { class: "about-card__label" }, "Contacto"),
    createEl("p", { class: "about-card__text" }, about.contact)
  );
  grid.appendChild(contactCard);

  container.appendChild(grid);
  section.appendChild(container);
  return section;
}

function createAboutCard(label, content) {
  const card = createEl("div", { class: "about-card" });
  card.append(
    createEl("h3", { class: "about-card__label" }, label),
    createEl("p", { class: "about-card__text" }, content)
  );
  return card;
}

function createProgramsCard() {
  const card = createEl("div", { class: "about-card" });
  card.append(createEl("h3", { class: "about-card__label" }, "Lo que ofrecemos"));
  const list = createEl("ul", { class: "about-card__list" });
  about.programs.forEach((program) => {
    list.appendChild(
      createEl("li", { class: "about-card__list-item" }, program)
    );
  });
  card.appendChild(list);
  return card;
}
