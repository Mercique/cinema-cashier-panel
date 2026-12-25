import { PAGE } from "./constants.js";
import { header, setupTheme } from "../components/header/header.js";
import { main } from "../components/main/main.js";
import { loadMovies } from "../modules/movies/index.js";
import { loadMoviePage } from "../modules/movies/components/moviePage.js";
import { notFound } from "../components/notFound/notFound.js";
import { footer } from "../components/footer/footer.js";
import { checkServer } from "../components/serverStatus/serverStatus.js";
import { loginModal, setupLoginModal } from "../components/loginModal/loginModal.js";

const isHome = location.pathname === "/" || location.pathname === "/index.html";
const filmId = location.pathname.match(/^\/films\/(\d+)\/?$/)?.[1];
document.title = isHome || filmId ? PAGE.name : `404 — ${PAGE.notFound} | ${PAGE.name}`;
const content = isHome ? main() : filmId ? "<main></main>" : notFound();
document.body.innerHTML = `
  ${header()}
  ${content}
  ${footer()}
  ${loginModal()}
`;

setupTheme();
setupLoginModal();
checkServer();

if (isHome) {
  loadMovies();
}

if (filmId) {
  loadMoviePage(filmId);
}
