import { PAGE } from "../../js/constants.js";

export function footer() {
  const currentYear = new Date().getFullYear();
  const years = currentYear > PAGE.startYear ? `${PAGE.startYear}-${currentYear}` : PAGE.startYear;

  return `
    <footer>
      <strong id="copyright">© ${years} ${PAGE.name}</strong>
      <span id="course">Проект по курсу «${PAGE.course}»</span>
    </footer>
  `;
}
