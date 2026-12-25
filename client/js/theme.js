import { THEME } from "./constants.js";

export function setupTheme() {
  const themeButton = document.getElementById("theme-button");
  let theme = localStorage.getItem(THEME.key) === THEME.light ? THEME.light : THEME.dark;

  function applyTheme() {
    const isDark = theme === THEME.dark;
    document.body.classList.toggle("dark", isDark);
    themeButton.title = isDark ? THEME.lightLabel : THEME.darkLabel;
  }

  applyTheme();

  themeButton.addEventListener("click", () => {
    theme = theme === THEME.dark ? THEME.light : THEME.dark;
    applyTheme();
    localStorage.setItem(THEME.key, theme);
  });
}
