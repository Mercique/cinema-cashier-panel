import { PAGE } from "../../js/constants.js";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const years = currentYear > PAGE.startYear ? PAGE.startYear + "-" + currentYear : PAGE.startYear;

  return `
    <footer class="footer">
      <strong class="footer-copyright" id="copyright">© ${years} ${PAGE.name}</strong>
      <span class="footer-course" id="course">Проект по курсу «${PAGE.course}»</span>
    </footer>
  `;
}
