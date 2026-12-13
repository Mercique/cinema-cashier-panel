import { APP_NAME } from "../../../../common/constants/app.constants.js";
import { AUTHOR_NAME, AUTHOR_ROLE, COURSE_LABEL } from "./footer.constants.js";
import { createServerStatus } from "../serverStatus/serverStatus.js";

function createInfoBlock(title, description) {
  const block = document.createElement("div");
  block.className = "site-footer__info";

  const heading = document.createElement("strong");
  heading.textContent = title;

  const detail = document.createElement("span");
  detail.textContent = description;

  block.append(heading, detail);
  return block;
}

export function createFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";

  footer.append(
    createInfoBlock(`© ${new Date().getFullYear()} ${APP_NAME}`, COURSE_LABEL),
    createInfoBlock(AUTHOR_NAME, AUTHOR_ROLE),
    createServerStatus(),
  );

  return footer;
}
