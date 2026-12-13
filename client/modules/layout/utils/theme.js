import { DARK_THEME_QUERY, THEME, THEME_KEY } from "../../../common/constants/app.constants.js";

export function getInitialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === THEME.LIGHT || saved === THEME.DARK) {
    return saved;
  }
  return matchMedia(DARK_THEME_QUERY).matches ? THEME.DARK : THEME.LIGHT;
}

export function otherTheme(theme) {
  return theme === THEME.DARK ? THEME.LIGHT : THEME.DARK;
}
