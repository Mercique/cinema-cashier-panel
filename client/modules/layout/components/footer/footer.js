import { APP_NAME } from "../../../../common/constants/app.constants.js";
import { AUTHOR_NAME, AUTHOR_ROLE, COURSE_LABEL } from "./footer.constants.js";
import { createServerStatus } from "../serverStatus/serverStatus.js";

function createInfoBlock(title, description) {
  const block = document.createElement("div");
  block.className = "site-footer__info";

  const heading = document.createElement("strong");
  heading.className = "site-footer__title";
  heading.textContent = title;

  const detail = document.createElement("span");
  detail.className = "site-footer__description";
  detail.textContent = description;

  block.append(heading, detail);
  return block;
}

export function createFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";

  const project = createInfoBlock(`© ${new Date().getFullYear()} ${APP_NAME}`, COURSE_LABEL);
  project.classList.add("site-footer__info--project");

  footer.append(
    project,
    createInfoBlock(AUTHOR_NAME, AUTHOR_ROLE),
    createServerStatus(),
  );

  return footer;
}
