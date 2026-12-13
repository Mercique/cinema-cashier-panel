import { BUTTON_COLOR } from "../../constants/app.constants.js";
import { DEFAULT_BUTTON_TYPE, ICON_POSITION } from "./button.constants.js";

export function createButton({
  text = "",
  icon = null,
  iconPosition = ICON_POSITION.LEFT,
  type = DEFAULT_BUTTON_TYPE,
  color = BUTTON_COLOR.PRIMARY,
  disabled = false,
  onClick,
  className = "",
} = {}) {
  const button = document.createElement("button");
  button.type = type;
  button.disabled = disabled;
  const palette = Object.values(BUTTON_COLOR).includes(color) ? color : BUTTON_COLOR.PRIMARY;
  button.className = `button button--${palette} ${className}`.trim();
  button.textContent = text;

  if (icon) {
    if (iconPosition === ICON_POSITION.RIGHT) {
      button.append(icon);
    } else {
      button.prepend(icon);
    }
  }

  if (onClick) {
    button.addEventListener("click", onClick);
  }
  return button;
}
