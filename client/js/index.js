import { LOGIN, PAGE } from "./constants.js";
import { header, setupTheme } from "../components/header/header.js";
import { main } from "../components/main/main.js";
import { loadMovies } from "../modules/movies/index.js";
import { loadMoviePage } from "../modules/movies/components/moviePage.js";
import { notFound } from "../components/notFound/notFound.js";
import { footer } from "../components/footer/footer.js";
import { accountPage, currentUser, loginModal, setupLoginModal } from "../modules/account/index.js";

const isHome = location.pathname === "/" || location.pathname === "/index.html";
const filmId = location.pathname.match(/^\/films\/(\d+)\/?$/)?.[1];
const isAccount = location.pathname === "/account" || location.pathname === "/account/";

function renderPage() {
  const user = currentUser();
  if (isAccount && !user) return location.replace("/");

  const title = isAccount ? LOGIN.title : `404 — ${PAGE.notFound}`;
  document.title = isHome || filmId ? PAGE.name : `${title} | ${PAGE.name}`;
  const content = isHome ? main() : isAccount ? accountPage(user) : filmId ? "<main></main>" : notFound();
  document.body.innerHTML = `
    ${header()}
    ${content}
    ${footer()}
    ${loginModal()}
  `;

  setupTheme();
  setupLoginModal(isAccount ? () => location.replace("/") : null);

  if (isHome) loadMovies();
  if (filmId) loadMoviePage(filmId);
}

renderPage();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) renderPage();
});
