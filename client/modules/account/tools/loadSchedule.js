import { request } from "../../../js/api.js";
import { escapeHtml } from "../../../js/escapeHtml.js";
import { getMovies } from "../../movies/utils/moviesApi.js";

function hallItem(hall) {
  return `<li>${escapeHtml(hall.name)} · Мест: ${escapeHtml(hall.capacity)}</li>`;
}

function bookingItem(booking) {
  return `<li data-booking="${escapeHtml(booking.id)}">
    <span>№${escapeHtml(booking.id)} · <span data-name>${escapeHtml(booking.fullName)}</span>
      · Билетов: <span data-count>${escapeHtml(booking.ticketCount)}</span></span>
    <div class="booking-actions">
      <button data-change-booking aria-label="Изменить или перенести бронь" title="Изменить или перенести бронь">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l4 4M3 21l5-1L21 7a2.83 2.83 0 0 0-4-4L4 16z"/>
        </svg>
      </button>
      <button data-remove-booking aria-label="Удалить бронь" title="Удалить бронь">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>
        </svg>
      </button>
    </div>
  </li>`;
}

function formatDuration(minutes) {
  return `${Math.floor(minutes / 60)} ч ${minutes % 60} мин`;
}

function sessionItem(session) {
  const [date, time] = session.startsAt.split("T");
  const day = date.split("-").reverse().join(".");
  return `
    <li data-id="${escapeHtml(session.id)}">
      <time datetime="${escapeHtml(session.startsAt)}">${escapeHtml(day)} ${escapeHtml(time.slice(0, 5))}</time>
      <strong>${escapeHtml(session.movieTitle)}</strong>
      <span>${formatDuration(session.durationMin)}</span>
      <span>Зал «${escapeHtml(session.hallName)}»</span>
      <div class="session-actions">
        <button data-edit aria-label="Изменить сеанс" title="Изменить сеанс">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l4 4M3 21l5-1L21 7a2.83 2.83 0 0 0-4-4L4 16z"/>
          </svg>
        </button>
        <button data-delete aria-label="Удалить сеанс" title="Удалить сеанс">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>
          </svg>
        </button>
      </div>
      <p role="alert" data-session-error></p>
      <details data-bookings>
        <summary>Брони</summary>
        <button class="primary-button" data-new-booking aria-label="Добавить бронь" title="Добавить бронь">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </button>
        <div aria-live="polite"></div>
      </details>
    </li>
  `;
}

async function loadList(container, url, renderItem, empty, error) {
  if (!container) {
    return;
  }
  try {
    const items = await request("GET", url);
    if (!container.isConnected) {
      return;
    }
    container.innerHTML = items.length ? `<ul>${items.map(renderItem).join("")}</ul>` : empty;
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
    await loadList(container, `${url}/${id}/bookings`, bookingItem,
      "Броней нет.", "Не удалось загрузить брони. Закройте и откройте список снова.");
    container.removeAttribute("aria-busy");
  }
  list.addEventListener("toggle", ({ target }) => {
    if (target.matches("[data-bookings]") && target.open) {
      loadBookings(target);
    }
  }, true);
  const refresh = () => loadList(list, url, sessionItem, "Сеансов нет.", "Не удалось загрузить сеансы.");
  const [halls, sessions, movies] = await Promise.all([
    loadList(main.querySelector("[data-halls]"), "/api/halls", hallItem, "Залов нет.", "Не удалось загрузить залы."),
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

  async function saveBooking(id, key, data) {
    if (busy) return;
    busy = true;
    clearSessionErrors();
    const message = bookingDialog.open ? bookingError : list.querySelector(`[data-id="${id}"] [data-session-error]`);
    message.textContent = "";
    try {
      const path = `${url}/${id}/bookings`;
      await request(!data ? "DELETE" : key ? "PUT" : "POST", key ? `${path}/${key}` : path, data);
      bookingDialog.close();
      for (const details of list.querySelectorAll("[data-bookings]")) {
        const current = details.closest("[data-id]").dataset.id;
        if (current === id || current === data?.sessionId) {
          if (details.open) loadBookings(details);
          else if (current === data?.sessionId) details.open = true;
        }
      }
    } catch (reason) {
      message.textContent = reason.status ? reason.message : "Не удалось связаться с сервером.";
    } finally {
      busy = false;
    }
  }

  bookingForm.querySelector("[data-cancel]").onclick = () => {
    if (!busy) bookingDialog.close();
  };
  bookingDialog.oncancel = (event) => {
    if (busy) event.preventDefault();
  };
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

  async function save(method, id, data) {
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
  form.querySelector("[data-cancel]").onclick = () => {
    if (!busy) {
      dialog.close();
    }
  };
  dialog.oncancel = (event) => {
    if (busy) {
      event.preventDefault();
    }
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.startsAt.length === 16) {
      data.startsAt += ":00";
    }
    save(editing ? "PUT" : "POST", editing, data);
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
      save("DELETE", id);
    }
  };
}
