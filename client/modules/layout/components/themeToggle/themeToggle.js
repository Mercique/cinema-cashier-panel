import { BUTTON_COLOR, THEME, THEME_KEY } from "../../../../common/constants/app.constants.js";
import { createButton } from "../../../../common/ui/button/button.js";
import { getInitialTheme, otherTheme } from "../../utils/theme.js";
import { THEME_LABEL } from "./themeToggle.constants.js";

function applyTheme(theme) {
  document.body.classList.toggle("app--dark", theme === THEME.DARK);
}

export function createThemeToggle() {
  let theme = getInitialTheme();
  applyTheme(theme);

  return createButton({
    text: THEME_LABEL[otherTheme(theme)],
    color: BUTTON_COLOR.NEUTRAL,
    className: "theme-toggle",
    onClick(event) {
      theme = otherTheme(theme);
      applyTheme(theme);
      event.currentTarget.textContent = THEME_LABEL[otherTheme(theme)];
      localStorage.setItem(THEME_KEY, theme);
    },
  });
}
