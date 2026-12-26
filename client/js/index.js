import { LOGIN, PAGE } from "./constants.js";
import { request } from "./api.js";
import { FILMS_PATH, ACCOUNT_PATH } from "./routes.js";
import { setupTheme } from "./theme.js";
import { App } from "../components/app/App.js";
import { Breadcrumbs } from "../components/breadcrumbs/Breadcrumbs.js";
import { Main } from "../components/main/Main.js";
import { NotFound } from "../components/notFound/NotFound.js";
import { AccountProfilePage, accountSession, accountLoginSetup, loadSchedule } from "../modules/account/index.js";
import {
  MOVIES,
  MoviesDetailsPage,
  getMovies,
  getMovieById,
  moviesPosterError,
  moviesSearch,
} from "../modules/movies/index.js";

const path = location.pathname;
const isHome = path === "/" || path === "/index.html";
const filmId = path.split("/")[2];
const filmPath = FILMS_PATH + "/" + filmId;
const isFilm = filmId && (path === filmPath || path === filmPath + "/");
const isAccount = path === ACCOUNT_PATH || path === ACCOUNT_PATH + "/";

const notFoundTitle = "404 — " + PAGE.notFound;

function initialPage(user) {
  if (isHome) {
    return { content: Main({ status: MOVIES.loading }) };
  }
  if (isAccount) {
    return { title: LOGIN.title, content: AccountProfilePage({ user }) };
  }
  if (isFilm) {
    return { title: "Фильм", content: MoviesDetailsPage({ status: MOVIES.loading }) };
  }
  return { title: notFoundTitle, content: NotFound() };
}

async function withSessions(moviesPromise) {
  const [movies, sessions] = await Promise.all([
    moviesPromise,
    request("GET", "/api/sessions").catch(() => null),
  ]);
  const byMovie = sessions && Map.groupBy(sessions, (session) => session.movieId);

  function addSessions(movie) {
    // null означает ошибку загрузки, пустой массив — отсутствие сеансов.
    if (!byMovie) {
      return { ...movie, sessions: null };
    }
    return { ...movie, sessions: byMovie.get(movie.id) ?? [] };
  }
  return Array.isArray(movies) ? movies.map(addSessions) : addSessions(movies);
}

async function loadFilms(main) {
  let films;
  try {
    films = await withSessions(getMovies());
  } catch {
    if (main.isConnected) {
      main.outerHTML = Main({ status: MOVIES.error });
    }
    return;
  }

  if (!main.isConnected) {
    return;
  }
  main.outerHTML = Main({ films });
  if (films.length) {
    moviesSearch(document.querySelector(".movies"));
  }
}

async function loadFilm(main) {
  let movie;
  try {
    movie = await withSessions(getMovieById(filmId));
  } catch (error) {
    if (error.status !== 400 && error.status !== 404) {
      if (main.isConnected) {
        main.outerHTML = MoviesDetailsPage({ status: MOVIES.error });
      }
      return;
    }
  }

  if (!main.isConnected) {
    return;
  }
  const title = movie ? movie.title : notFoundTitle;
  document.title = title + " | " + PAGE.name;
  document.querySelector(".breadcrumbs").outerHTML = Breadcrumbs({ title });
  main.outerHTML = movie ? MoviesDetailsPage({ movie }) : NotFound();
}

function renderPage() {
  const user = accountSession();
  if (isAccount && !user) {
    return location.replace("/");
  }

  const page = initialPage(user);
  document.title = isHome || isFilm ? PAGE.name : page.title + " | " + PAGE.name;
  document.body.innerHTML = App({ ...page, isAccount });
  setupTheme();
  accountLoginSetup(user, () => {
    if (isAccount) {
      return location.replace("/");
    }
    location.reload();
  });

  const main = document.querySelector("main");
  if (isHome) {
    loadFilms(main);
  } else if (isFilm) {
    loadFilm(main);
  } else if (isAccount) {
    loadSchedule(main);
  }
}

document.body.addEventListener("error", moviesPosterError, true);
renderPage();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    renderPage();
  }
});
