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

function fillOptions(hallId, movieId, halls, movies) {
  for (const hall of halls) {
    hallId.add(new Option(hall.name, hall.id));
  }
  for (const movie of movies) {
    if (movie.durationMin > 0) {
      const label = `${movie.title} · ${formatDuration(movie.durationMin)}`;
      movieId.add(new Option(label, movie.id));
    }
  }
}

export async function loadSchedule(main) {
  const list = main.querySelector(".sessions");
  if (!list) {
    return;
  }
  const add = main.querySelector(".add-session");
  const dialog = main.querySelector(".session-dialog");
  const form = dialog.querySelector(".schedule-form");
  const warning = main.querySelector(".schedule-warning");
  const error = form.querySelector(".form-error");
  const movieId = form.querySelector("#movieId");
  const hallId = form.querySelector("#hallId");
  const startsAt = form.querySelector("#startsAt");
  const url = "/api/sessions";

  async function loadBookings(target) {
    const previous = target.querySelector(".booking-list");
    const container = previous.cloneNode(false);
    previous.replaceWith(container);
    const id = target.closest(".session-item").id.slice("session-".length);
    container.textContent = "Загрузка броней…";
    await loadList(container, `${url}/${id}/bookings`, BookingsList,
      "Не удалось загрузить брони. Закройте и откройте список снова!");
  }
  list.addEventListener("toggle", ({ target }) => {
    if (target.matches(".bookings") && target.open) {
      loadBookings(target);
    }
  }, true);

  const refresh = () => loadList(list, url, SessionsList, "Не удалось загрузить сеансы!");
  const [halls, sessions, movies] = await Promise.all([
    loadList(main.querySelector(".halls"), "/api/halls", HallsList, "Не удалось загрузить залы!"),
    refresh(),
    getMovies().catch(() => null),
  ]);
  if (!main.isConnected || !sessions) {
    return;
  }

  fillOptions(hallId, movieId, halls || [], movies || []);
  add.disabled = !movieId.length || !hallId.length;
  warning.textContent = add.disabled ? "Для сохранения нужны фильмы с указанной длительностью и залы!" : "";

  let items = sessions;
  let editing;
  let busy = false;

  const bookingDialog = main.querySelector(".booking-dialog");
  const bookingForm = bookingDialog.querySelector(".schedule-form");
  const bookingError = bookingForm.querySelector(".form-error");
  const availability = bookingForm.querySelector(".booking-availability");
  const fullName = bookingForm.querySelector("#fullName");
  const ticketCount = bookingForm.querySelector("#ticketCount");
  const sessionId = bookingForm.querySelector("#sessionId");
  let sourceId;
  let bookingId;
  let availabilityRequest = 0;

  async function updateAvailability() {
    const current = ++availabilityRequest;
    availability.textContent = "Проверяем свободные места…";
    try {
      const sessions = await request("GET", url);
      if (current !== availabilityRequest) {
        return;
      }
      const session = sessions.find((item) => item.id === sessionId.value);
      availability.textContent = session
        ? `Свободно ${Math.max(0, session.capacity - session.booked)} из ${session.capacity} мест`
        : "Сеанс больше недоступен";
    } catch {
      if (current === availabilityRequest) {
        availability.textContent = "Не удалось узнать количество свободных мест";
      }
    }
  }

  sessionId.onchange = updateAvailability;

  function clearSessionErrors() {
    const previous = list.querySelector(".session-error:not(:empty)");
    if (previous) {
      previous.textContent = "";
    }
  }

  function openBooking(session, row) {
    sourceId = session.id;
    bookingId = row?.id.slice("booking-".length);
    bookingForm.reset();
    bookingError.textContent = "";
    clearSessionErrors();
    bookingForm.querySelector("#booking-title").textContent = row ? `Бронь №${bookingId}` : "Новая бронь";
    if (row) {
      fullName.value = row.querySelector(".booking-name").textContent;
      ticketCount.value = row.querySelector(".booking-count").textContent;
    }
    sessionId.replaceChildren();
    for (const item of items) {
      if (item.id === sourceId || (row && item.movieId === session.movieId)) {
        const label = `${item.startsAt.replace("T", " ")} · ${item.hallName} · №${item.id}`;
        sessionId.add(new Option(label, item.id));
      }
    }
    sessionId.value = sourceId;
    updateAvailability();
    bookingDialog.showModal();
  }

  function refreshBookings(sourceId, destinationId) {
    for (const details of list.querySelectorAll(".bookings")) {
      const id = details.closest(".session-item").id.slice("session-".length);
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
    if (busy) {
      return;
    }
    busy = true;
    clearSessionErrors();
    const message = bookingDialog.open ? bookingError : list.querySelector(`#session-${id} .session-error`);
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
      message.textContent = reason.status ? reason.message : "Не удалось связаться с сервером!";
      if (bookingDialog.open && reason.code === "HALL_CAPACITY") {
        updateAvailability();
      }
    } finally {
      busy = false;
    }
  }

  for (const modal of [dialog, bookingDialog]) {
    modal.querySelector(".cancel-button").onclick = () => {
      if (!busy) {
        modal.close();
      }
    };

    modal.oncancel = (event) => {
      if (busy) {
        event.preventDefault();
      }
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
    form.querySelector("#session-title").textContent = session ? `Сеанс №${editing}` : "Новый сеанс";
    if (session) {
      movieId.value = session.movieId;
      hallId.value = session.hallId;
      startsAt.value = session.startsAt;
      if (!movieId.value) {
        error.textContent = "Выберите фильм с указанной длительностью!";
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
    const message = dialog.open ? error : list.querySelector(`#session-${id} .session-error`);
    message.textContent = "";
    try {
      await request(method, id ? `${url}/${id}` : url, data);
      dialog.close();
      items = (await refresh()) || [];
    } catch (reason) {
      message.textContent = reason.status ? reason.message : "Не удалось связаться с сервером!";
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
    const id = event.target.closest(".session-item")?.id.slice("session-".length);
    const session = items.find((item) => item.id === id);
    if (!session || busy) {
      return;
    }
    const row = event.target.closest(".booking-item");
    if (event.target.closest(".new-booking, .change-booking")) {
      openBooking(session, row);
    }
    const rowId = row?.id.slice("booking-".length);
    if (event.target.matches(".remove-booking")
      && confirm(`Удалить бронь №${rowId} на имя «${row.querySelector(".booking-name").textContent}»?`)) {
      saveBooking(id, rowId);
    }
    if (event.target.matches(".edit-session")) {
      openForm(session);
    }
    if (event.target.matches(".delete-session") && confirm(`Удалить сеанс №${id} «${session.movieTitle}»?`)) {
      saveSession("DELETE", id);
    }
  };
}
