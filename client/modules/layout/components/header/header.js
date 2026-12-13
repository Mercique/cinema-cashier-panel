import { APP_NAME, BUTTON_COLOR } from "../../../../common/constants/app.constants.js";
import { HOME_LABEL, HOME_URL } from "./header.constants.js";
import { createButton } from "../../../../common/ui/button/button.js";
import { createThemeToggle } from "../themeToggle/themeToggle.js";

export function createHeader() {
  const header = document.createElement("header");
  header.className = "site-header";

  const logo = document.createElement("img");
  logo.src = new URL("../../../../assets/logo.svg", import.meta.url).href;
  logo.className = "site-header__logo";
  logo.alt = "";
  logo.width = 36;
  logo.height = 36;

  const brand = createButton({
    icon: logo,
    text: APP_NAME,
    color: BUTTON_COLOR.GHOST,
    className: "site-header__brand",
    onClick: () => window.location.assign(HOME_URL),
  });
  brand.title = HOME_LABEL;

  header.append(brand, createThemeToggle());
  return header;
}
