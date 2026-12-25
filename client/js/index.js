import { LOGIN, PAGE } from "./constants.js";
import { FILMS_PATH, ACCOUNT_PATH } from "./routes.js";
import { header, setupTheme } from "../components/header/header.js";
import { breadcrumbs } from "../components/breadcrumbs/breadcrumbs.js";
import { main } from "../components/main/main.js";
import { loadMovies } from "../modules/movies/index.js";
import { loadMoviePage } from "../modules/movies/components/moviePage.js";
import { notFound } from "../components/notFound/notFound.js";
import { footer } from "../components/footer/footer.js";
import { accountPage, currentUser, loginModal, setupLoginModal } from "../modules/account/index.js";

const isHome = location.pathname === "/" || location.pathname === "/index.html";
const filmId = location.pathname.split("/")[2];
const filmPath = FILMS_PATH + "/" + filmId;
const isFilm = filmId && (location.pathname === filmPath || location.pathname === filmPath + "/");
const isAccount = location.pathname === ACCOUNT_PATH || location.pathname === ACCOUNT_PATH + "/";

function renderPage() {
  const user = currentUser();
  if (isAccount && !user) return location.replace("/");

  const title = isAccount ? LOGIN.title : isFilm ? "Фильм" : `404 — ${PAGE.notFound}`;
  document.title = isHome || isFilm ? PAGE.name : `${title} | ${PAGE.name}`;
  const content = isHome ? main() : isAccount ? accountPage(user) : isFilm ? "<main></main>" : notFound();
  document.body.innerHTML = `
    ${header()}
    ${isHome ? "" : breadcrumbs(title)}
    ${content}
    ${footer()}
    ${loginModal()}
  `;

  setupTheme();
  setupLoginModal(isAccount ? () => location.replace("/") : null);

  if (isHome) loadMovies();
  if (isFilm) loadMoviePage(filmId);
}

renderPage();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) renderPage();
});
