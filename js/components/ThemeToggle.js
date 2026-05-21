import { createEl } from "../utils/domHelpers.js";
import { toggleTheme } from "../services/themeService.js";

export function createThemeToggle() {
  const isDark =
    document.documentElement.getAttribute("data-theme") === "dark";

  const btn = createEl("button", {
    class: "theme-toggle",
    attrs: {
      type: "button",
      "aria-label": isDark ? "Activar modo claro" : "Activar modo oscuro",
    },
  });

  const icon = createEl("span", { class: "theme-toggle__icon" }, isDark ? "☀️" : "🌙");
  btn.appendChild(icon);

  btn.addEventListener("click", () => {
    const next = toggleTheme();
    icon.textContent = next === "dark" ? "☀️" : "🌙";
    btn.setAttribute(
      "aria-label",
      next === "dark" ? "Activar modo claro" : "Activar modo oscuro"
    );
  });

  return btn;
}
