import { PAGE, SERVER } from "../js/constants.js";

export function footer() {
  const currentYear = new Date().getFullYear();
  const years = currentYear > PAGE.startYear ? `${PAGE.startYear}-${currentYear}` : PAGE.startYear;

  return `
    <footer>
      <div class="project">
        <strong id="copyright">© ${years} ${PAGE.name}</strong>
        <span id="course">Проект по курсу «${PAGE.course}»</span>
      </div>
      <div>
        <strong id="author">${PAGE.author}</strong>
        <span id="group">Студент группы ${PAGE.group}</span>
      </div>
      <p id="server-status" role="status">${SERVER.checking}</p>
    </footer>
  `;
}
