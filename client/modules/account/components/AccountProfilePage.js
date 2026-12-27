import { LOGIN } from "../../../js/constants.js";
import { escapeHtml } from "../../../js/escapeHtml.js";

export function AccountProfilePage({ user }) {
  const showSchedule = user.role === "Кассир" || user.role === "Администратор";
  return `
    <main class="account-page">
      <h1 class="account-title">${LOGIN.title}</h1>
      <dl class="account-details">
        <div class="account-field">
          <dt class="account-label">${LOGIN.username}</dt>
          <dd class="account-value">${escapeHtml(user.username)}</dd>
        </div>
        <div class="account-field">
          <dt class="account-label">Роль</dt>
          <dd class="account-value">${escapeHtml(user.role)}</dd>
        </div>
      </dl>
      ${showSchedule ? `
        <section class="schedule">
          <h2>Залы</h2>
          <div data-halls>Загрузка залов…</div>
        </section>
        <section class="schedule">
          <div class="schedule-heading">
            <h2>Расписание сеансов</h2>
            <button class="primary-button" type="button" data-add disabled title="Добавить сеанс">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <p role="alert" data-warning></p>
          <dialog>
            <form novalidate>
              <h3 id="session-title"></h3>
              <label>Фильм и длительность<select name="movieId"></select></label>
              <label>Зал<select name="hallId"></select></label>
              <label>Начало сеанса<input type="datetime-local" name="startsAt" step="1"></label>
              <p role="alert"></p>
              <div>
                <button class="primary-button" type="submit">Сохранить</button>
                <button type="button" data-cancel>Отмена</button>
              </div>
            </form>
          </dialog>
          <dialog data-booking-dialog>
            <form novalidate>
              <h3 id="booking-title"></h3>
              <label>ФИО зрителя<input name="fullName"></label>
              <label>Билетов<input name="ticketCount" type="number" value="1"></label>
              <label>Сеанс<select name="sessionId"></select></label>
              <p role="alert"></p>
              <div>
                <button class="primary-button" type="submit">Сохранить</button>
                <button type="button" data-cancel>Отмена</button>
              </div>
            </form>
          </dialog>
          <div data-sessions>Загрузка сеансов…</div>
        </section>
      ` : ""}
    </main>
  `;
}
