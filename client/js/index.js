import { PAGE, THEME, SERVER } from "./constants.js";
import { header } from "../components/header.js";
import { main } from "../components/main.js";
import { footer } from "../components/footer.js";

document.title = PAGE.name;
document.body.insertAdjacentHTML("afterbegin", header() + main() + footer());

// При первом посещении берём тему из настроек системы.
const themeButton = document.getElementById("theme-button");
let theme = localStorage.getItem(THEME.key);

if (theme !== THEME.light && theme !== THEME.dark) {
  theme = window.matchMedia(THEME.systemDark).matches ? THEME.dark : THEME.light;
}

function applyTheme() {
  const isDark = theme === THEME.dark;
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? THEME.lightLabel : THEME.darkLabel;
}

applyTheme();

themeButton.addEventListener("click", () => {
  theme = theme === THEME.dark ? THEME.light : THEME.dark;
  applyTheme();
  localStorage.setItem(THEME.key, theme);
});

async function checkServer() {
  const status = document.getElementById("server-status");

  try {
    const response = await fetch(SERVER.url, { cache: "no-store" });
    const data = await response.json();

    if (!response.ok || data?.status !== SERVER.ok) {
      throw new Error(SERVER.error);
    }

    status.textContent = SERVER.online;
    status.className = "online";
  } catch (error) {
    status.textContent = SERVER.offline;
    status.className = "offline";
    console.warn(error.message);
  }
}

checkServer();
