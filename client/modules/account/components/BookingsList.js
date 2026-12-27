import { escapeHtml } from "../../../js/escapeHtml.js";

function bookingItem(booking) {
  return `<li class="booking-item" id="booking-${escapeHtml(booking.id)}">
    <span>№${escapeHtml(booking.id)} · <span class="booking-name">${escapeHtml(booking.fullName)}</span>
      · Билетов: <span class="booking-count">${escapeHtml(booking.ticketCount)}</span></span>
    <div class="booking-actions">
      <button type="button" class="change-booking" title="Изменить или перенести бронь">
        <svg viewBox="0 0 24 24">
          <path d="M15 5l4 4M3 21l5-1L21 7a2.83 2.83 0 0 0-4-4L4 16z"/>
        </svg>
      </button>
      <button type="button" class="remove-booking" title="Удалить бронь">
        <svg viewBox="0 0 24 24">
          <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>
        </svg>
      </button>
    </div>
  </li>`;
}

export function BookingsList(bookings) {
  return bookings.length ? `<ul>${bookings.map(bookingItem).join("")}</ul>` : "Броней нет.";
}
