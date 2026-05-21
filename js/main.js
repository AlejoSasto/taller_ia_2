import { initTheme } from "./services/themeService.js";
import { bindSmoothScroll } from "./utils/scrollTo.js";
import { createNavbar } from "./components/Navbar.js";
import { createHero } from "./components/Hero.js";
import { createGenreSection } from "./components/GenreSection.js";
import { createAboutSection } from "./components/AboutSection.js";
import { createAuthorSection } from "./components/AuthorSection.js";
import { createMusicGameSection } from "./components/MusicGameSection.js";
import { createChatbot } from "./components/Chatbot.js";
import { createFooter } from "./components/Footer.js";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();

  const app = document.getElementById("app");
  if (!app) return;

  const main = document.createElement("main");
  main.append(
    createHero(),
    createGenreSection(),
    createMusicGameSection(),
    createAboutSection(),
    createAuthorSection()
  );

  app.append(
    createNavbar(),
    main,
    createChatbot(),
    createFooter()
  );

  bindSmoothScroll(app);
});
