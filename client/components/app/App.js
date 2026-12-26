import { Header } from "../header/Header.js";
import { Breadcrumbs } from "../breadcrumbs/Breadcrumbs.js";
import { Footer } from "../footer/Footer.js";
import { AccountLoginModal } from "../../modules/account/index.js";

export function App({ title, content, isAccount }) {
  return `
    ${Header({ isAccount })}
    ${title ? Breadcrumbs({ title }) : ""}
    ${content}
    ${Footer()}
    ${AccountLoginModal()}
  `;
}
