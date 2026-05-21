import { createEl } from "../utils/domHelpers.js";
import { author } from "../data/author.js";

export function createAuthorSection() {
  const section = createEl("section", {
    class: "section",
    attrs: { id: "autor", "aria-labelledby": "author-title" },
  });

  const container = createEl("div", { class: "container" });

  container.append(
    createEl("h2", {
      class: "section__title",
      attrs: { id: "author-title" },
    }, "Sobre el autor"),
    createEl(
      "p",
      { class: "section__subtitle" },
      "Desarrollador de esta landing page — Music AI UdeC."
    )
  );

  const layout = createEl("div", { class: "author-section__layout" });

  const profile = createEl("aside", { class: "author-card" });
  profile.append(
    createEl("img", {
      class: "author-card__photo",
      attrs: {
        src: author.photo,
        alt: `Foto de ${author.fullName}`,
        loading: "lazy",
        width: "160",
        height: "160",
      },
    }),
    createEl("h3", { class: "author-card__name" }, author.fullName),
    createEl("p", { class: "author-card__title" }, author.title),
    createEl("p", { class: "author-card__bio" }, author.bio)
  );

  const details = createEl("div", { class: "author-detail" });

  details.append(
    createTimelineBlock("Formación académica", author.education, "degree", "institution", "years"),
    createTimelineBlock("Experiencia", author.experience, "role", "company", "years", "description"),
    createSkillsBlock(),
    createProjectsBlock(),
    createLanguagesBlock(),
    createContactBlock()
  );

  layout.append(profile, details);
  container.appendChild(layout);
  section.appendChild(container);
  return section;
}

function createTimelineBlock(title, items, titleKey, orgKey, yearsKey, descKey) {
  const block = createEl("div", { class: "author-detail__block" });
  block.append(createEl("h3", { class: "author-detail__heading" }, title));

  items.forEach((item) => {
    const el = createEl("div", { class: "timeline-item" });
    el.append(
      createEl("p", { class: "timeline-item__title" }, item[titleKey]),
      createEl(
        "p",
        { class: "timeline-item__meta" },
        `${item[orgKey]} · ${item[yearsKey]}`
      )
    );
    if (descKey && item[descKey]) {
      el.append(createEl("p", { class: "timeline-item__desc" }, item[descKey]));
    }
    block.appendChild(el);
  });

  return block;
}

function createSkillsBlock() {
  const block = createEl("div", { class: "author-detail__block" });
  block.append(createEl("h3", { class: "author-detail__heading" }, "Habilidades"));
  const skills = createEl("div", { class: "skills" });
  author.skills.forEach((skill) => {
    skills.appendChild(createEl("span", { class: "skill-chip" }, skill));
  });
  block.appendChild(skills);
  return block;
}

function createProjectsBlock() {
  const block = createEl("div", { class: "author-detail__block" });
  block.append(createEl("h3", { class: "author-detail__heading" }, "Proyectos destacados"));

  author.projects.forEach((project) => {
    const item = createEl("div", { class: "timeline-item" });
    const title = project.link
      ? createEl("a", {
          class: "timeline-item__title",
          attrs: { href: project.link },
        }, project.name)
      : createEl("p", { class: "timeline-item__title" }, project.name);
    item.append(title, createEl("p", { class: "timeline-item__desc" }, project.description));
    block.appendChild(item);
  });

  return block;
}

function createLanguagesBlock() {
  const block = createEl("div", { class: "author-detail__block" });
  block.append(createEl("h3", { class: "author-detail__heading" }, "Idiomas"));
  block.append(
    createEl("p", { class: "about-card__text" }, author.languages.join(" · "))
  );
  return block;
}

function createContactBlock() {
  const block = createEl("div", { class: "author-detail__block" });
  block.append(createEl("h3", { class: "author-detail__heading" }, "Contacto"));

  const links = createEl("div", { class: "author-contact" });

  if (author.contact.email) {
    links.appendChild(
      createEl("a", {
        class: "author-contact__link",
        attrs: { href: `mailto:${author.contact.email}` },
      }, `✉ ${author.contact.email}`)
    );
  }
  if (author.contact.linkedin) {
    links.appendChild(
      createEl("a", {
        class: "author-contact__link",
        attrs: {
          href: author.contact.linkedin,
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }, "LinkedIn")
    );
  }
  if (author.contact.github) {
    links.appendChild(
      createEl("a", {
        class: "author-contact__link",
        attrs: {
          href: author.contact.github,
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }, "GitHub")
    );
  }

  block.appendChild(links);
  return block;
}
