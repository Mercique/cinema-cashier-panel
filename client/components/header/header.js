import { PAGE, LOGIN, THEME } from "../../js/constants.js";

export function header() {
  return `
    <header>
      <a class="brand" href="/" title="${PAGE.home}">
        <img src="/assets/logo.svg" alt="">
        <span id="app-name">${PAGE.name}</span>
      </a>
      <div class="header-actions">
        <button id="theme-button" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path class="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>
            <g class="sun">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2 M12 20v2 M2 12h2 M20 12h2
                       M5 5l1.5 1.5 M17.5 17.5L19 19 M5 19l1.5-1.5 M17.5 6.5L19 5"/>
            </g>
          </svg>
        </button>
        <button id="login-button" class="primary-button" type="button" aria-haspopup="dialog">
          ${LOGIN.button}
        </button>
      </div>
    </header>
  `;
}

export function setupTheme() {
  // При первом посещении берём тему из настроек системы.
  const themeButton = document.getElementById("theme-button");
  let theme = localStorage.getItem(THEME.key);

  if (theme !== THEME.light && theme !== THEME.dark) {
    theme = window.matchMedia(THEME.systemDark).matches ? THEME.dark : THEME.light;
  }

  function applyTheme() {
    const isDark = theme === THEME.dark;
    document.body.classList.toggle("dark", isDark);
    const label = isDark ? THEME.lightLabel : THEME.darkLabel;
    themeButton.title = label;
    themeButton.setAttribute("aria-label", label);
  }

  applyTheme();

  themeButton.addEventListener("click", () => {
    theme = theme === THEME.dark ? THEME.light : THEME.dark;
    applyTheme();
    localStorage.setItem(THEME.key, theme);
  });
}
