import { request } from "../../../js/api.js";
import { getMovies } from "../../movies/utils/moviesApi.js";
import { HallsList } from "../components/HallsList.js";
import { BookingsList } from "../components/BookingsList.js";
import { SessionsList } from "../components/SessionsList.js";
import { formatDuration } from "../utils/formatDuration.js";

async function loadList(container, url, render, error) {
  if (!container) {
    return;
  }
  try {
    const items = await request("GET", url);
    if (!container.isConnected) {
      return;
    }
    container.innerHTML = render(items);
    return items;
  } catch {
    if (container.isConnected) {
      container.textContent = error;
    }
  }
}

function fillOptions(form, halls, movies) {
  const { hallId, movieId } = form.elements;
  for (const hall of halls) {
    hallId.add(new Option(hall.name, hall.id));
  }
  for (const movie of movies) {
    if (movie.isActive && movie.durationMin > 0) {
      const label = `${movie.title} · ${formatDuration(movie.durationMin)}`;
      movieId.add(new Option(label, movie.id));
    }
  }
}

export async function loadSchedule(main) {
  const list = main.querySelector("[data-sessions]");
  if (!list) {
    return;
  }
  const add = main.querySelector("[data-add]");
  const dialog = main.querySelector("dialog");
  const form = dialog.querySelector("form");
  const warning = main.querySelector("[data-warning]");
  const error = form.querySelector("[role=alert]");
  const { movieId, hallId, startsAt } = form.elements;
  const url = "/api/sessions";
  async function loadBookings(target) {
    const previous = target.querySelector("div");
    const container = previous.cloneNode(false);
    previous.replaceWith(container);
    const id = target.closest("[data-id]").dataset.id;
    container.setAttribute("aria-busy", "true");
    container.textContent = "Загрузка броней…";
    await loadList(container, `${url}/${id}/bookings`, BookingsList,
      "Не удалось загрузить брони. Закройте и откройте список снова.");
    container.removeAttribute("aria-busy");
  }
  list.addEventListener("toggle", ({ target }) => {
    if (target.matches("[data-bookings]") && target.open) {
      loadBookings(target);
    }
  }, true);
  const refresh = () => loadList(list, url, SessionsList, "Не удалось загрузить сеансы.");
  const [halls, sessions, movies] = await Promise.all([
    loadList(main.querySelector("[data-halls]"), "/api/halls", HallsList, "Не удалось загрузить залы."),
    refresh(),
    getMovies().catch(() => []),
  ]);
  if (!main.isConnected || !sessions) {
    return;
  }

  fillOptions(form, halls ?? [], movies);
  add.disabled = !movieId.length || !hallId.length;
  if (add.disabled) {
    warning.textContent = "Для сохранения нужны доступные фильмы и залы.";
  }

  let items = sessions;
  let editing;
  let busy = false;

  const bookingDialog = main.querySelector("[data-booking-dialog]");
  const bookingForm = bookingDialog.querySelector("form");
  const bookingError = bookingForm.querySelector("[role=alert]");
  const { fullName, ticketCount, sessionId } = bookingForm.elements;
  let sourceId;
  let bookingId;

  function clearSessionErrors() {
    const previous = list.querySelector("[data-session-error]:not(:empty)");
    if (previous) previous.textContent = "";
  }

  function openBooking(session, row) {
    sourceId = session.id;
    bookingId = row?.dataset.booking;
    bookingForm.reset();
    bookingError.textContent = "";
    clearSessionErrors();
    bookingForm.querySelector("h3").textContent = row ? `Бронь №${bookingId}` : "Новая бронь";
    if (row) {
      fullName.value = row.querySelector("[data-name]").textContent;
      ticketCount.value = row.querySelector("[data-count]").textContent;
    }
    sessionId.replaceChildren();
    for (const item of items) {
      if (item.id === sourceId || (row && item.movieId === session.movieId)) {
        const label = `${item.startsAt.replace("T", " ")} · ${item.hallName} · №${item.id}`;
        sessionId.add(new Option(label, item.id));
      }
    }
    sessionId.value = sourceId;
    bookingDialog.showModal();
  }

  function refreshBookings(sourceId, destinationId) {
    for (const details of list.querySelectorAll("[data-bookings]")) {
      const id = details.closest("[data-id]").dataset.id;
      if (id !== sourceId && id !== destinationId) {
        continue;
      }
      if (details.open) {
        loadBookings(details);
      } else if (id === destinationId) {
        details.open = true;
      }
    }
  }

  async function saveBooking(id, bookingId, data) {
    if (busy) return;
    busy = true;
    clearSessionErrors();
    const message = bookingDialog.open ? bookingError : list.querySelector(`[data-id="${id}"] [data-session-error]`);
    message.textContent = "";
    try {
      const path = `${url}/${id}/bookings`;
      const bookingUrl = bookingId ? `${path}/${bookingId}` : path;
      let method = "DELETE";
      if (data) {
        method = bookingId ? "PUT" : "POST";
      }
      await request(method, bookingUrl, data);
      bookingDialog.close();
      refreshBookings(id, data?.sessionId);
    } catch (reason) {
      message.textContent = reason.status ? reason.message : "Не удалось связаться с сервером.";
    } finally {
      busy = false;
    }
  }

  for (const modal of [dialog, bookingDialog]) {
    modal.querySelector("[data-cancel]").onclick = () => {
      if (!busy) modal.close();
    };
    modal.oncancel = (event) => {
      if (busy) event.preventDefault();
    };
  }

  bookingForm.onsubmit = (event) => {
    event.preventDefault();
    saveBooking(sourceId, bookingId, {
      fullName: fullName.value, ticketCount: ticketCount.valueAsNumber, sessionId: sessionId.value,
    });
  };

  function openForm(session) {
    if (busy || add.disabled) {
      return;
    }
    editing = session?.id;
    form.reset();
    error.textContent = "";
    clearSessionErrors();
    form.querySelector("h3").textContent = session ? `Сеанс №${editing}` : "Новый сеанс";
    if (session) {
      movieId.value = session.movieId;
      hallId.value = session.hallId;
      startsAt.value = session.startsAt;
      if (!movieId.value) {
        error.textContent = "Фильм снят с проката. Выберите другой.";
      }
    }
    dialog.showModal();
  }

  async function saveSession(method, id, data) {
    if (busy) {
      return;
    }
    busy = true;
    clearSessionErrors();
    const message = dialog.open ? error : list.querySelector(`[data-id="${id}"] [data-session-error]`);
    message.textContent = "";
    try {
      await request(method, id ? `${url}/${id}` : url, data);
      dialog.close();
      items = await refresh() ?? [];
    } catch (reason) {
      message.textContent = reason.status ? reason.message : "Не удалось связаться с сервером.";
    } finally {
      busy = false;
    }
  }

  add.onclick = () => openForm();
  form.onsubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.startsAt.length === 16) {
      data.startsAt += ":00";
    }
    saveSession(editing ? "PUT" : "POST", editing, data);
  };
  list.onclick = (event) => {
    const id = event.target.closest("[data-id]")?.dataset.id;
    const session = items.find((item) => item.id === id);
    if (!session || busy) {
      return;
    }
    const row = event.target.closest("[data-booking]");
    if (event.target.closest("[data-new-booking], [data-change-booking]")) {
      openBooking(session, row);
    }
    if (event.target.matches("[data-remove-booking]")
      && confirm(`Удалить бронь №${row.dataset.booking} на имя «${row.querySelector("[data-name]").textContent}»?`)) {
      saveBooking(id, row.dataset.booking);
    }
    if (event.target.matches("[data-edit]")) {
      openForm(session);
    }
    if (event.target.matches("[data-delete]") && confirm(`Удалить сеанс №${id} «${session.movieTitle}»?`)) {
      saveSession("DELETE", id);
    }
  };
}
