import { BUTTON_COLOR, THEME_KEY } from "../../../../common/constants/app.constants.js";
import { createButton } from "../../../../common/ui/button/button.js";
import { getInitialTheme, otherTheme } from "../../utils/theme.js";
import { THEME_LABEL } from "./themeToggle.constants.js";

export function createThemeToggle() {
  const root = document.documentElement;
  root.dataset.theme = getInitialTheme();

  return createButton({
    text: THEME_LABEL[otherTheme(root.dataset.theme)],
    color: BUTTON_COLOR.NEUTRAL,
    className: "theme-toggle",
    onClick(event) {
      const next = otherTheme(root.dataset.theme);
      root.dataset.theme = next;
      event.currentTarget.textContent = THEME_LABEL[otherTheme(next)];

      localStorage.setItem(THEME_KEY, next);
    },
  });
}
