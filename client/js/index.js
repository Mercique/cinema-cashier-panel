import { LOGIN, PAGE } from "./constants.js";
import { header, setupTheme } from "../components/header/header.js";
import { main } from "../components/main/main.js";
import { notFound } from "../components/notFound/notFound.js";
import { footer } from "../components/footer/footer.js";
import { checkServer } from "../components/serverStatus/serverStatus.js";
import { accountPage, currentUser, loginModal, setupLoginModal } from "../modules/account/index.js";

const isHome = location.pathname === "/" || location.pathname === "/index.html";
const isAccount = location.pathname === "/account" || location.pathname === "/account/";

function renderPage() {
  const user = currentUser();
  if (isAccount && !user) return location.replace("/");

  const title = isAccount ? LOGIN.title : `404 — ${PAGE.notFound}`;
  document.title = isHome ? PAGE.name : `${title} | ${PAGE.name}`;
  document.body.innerHTML = `
    ${header()}
    ${isHome ? main() : isAccount ? accountPage(user) : notFound()}
    ${footer()}
    ${loginModal()}
  `;

  setupTheme();
  setupLoginModal(isAccount ? () => location.replace("/") : null);
  checkServer();
}

renderPage();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) renderPage();
});
