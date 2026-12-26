import { PAGE, LOGIN } from "../../js/constants.js";
import { ACCOUNT_PATH } from "../../js/routes.js";
import { AccountUserIcon } from "../../modules/account/index.js";

export function Header({ isAccount } = {}) {
  const accountTag = isAccount ? "button" : "a";

  return `
    <header class="header">
      <a class="brand" href="/" title="${PAGE.home}">
        <img class="brand-logo" src="/assets/logo.svg" alt="Логотип «${PAGE.name}»">
        <span class="app-name" id="app-name">${PAGE.name}</span>
      </a>
      <div class="header-actions">
        <button id="login-button" class="primary-button" type="button">
          ${AccountUserIcon()} ${LOGIN.button}
        </button>
        <${accountTag}
          id="account-button"
          class="primary-button"
          ${isAccount ? 'type="button" disabled' : `href="${ACCOUNT_PATH}"`}
          hidden
          title="${LOGIN.title}"
        >
          ${AccountUserIcon()}
          <span class="user-role" id="user-role" hidden></span>
        </${accountTag}>
        <button
          id="logout-button"
          class="primary-button"
          type="button"
          hidden
          title="${LOGIN.logout}"
        >
          <svg class="logout-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path class="logout-symbol" d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M9 12h12m-5-5 5 5-5 5"/>
          </svg>
        </button>
        <button class="theme-button" id="theme-button" type="button">
          <svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path class="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>
            <g class="sun">
              <circle class="sun-center" cx="12" cy="12" r="4"/>
              <path class="sun-rays" d="M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.5 1.5 M17.5 17.5L19 19 M5 19l1.5-1.5 M17.5 6.5L19 5"/>
            </g>
          </svg>
        </button>
      </div>
    </header>
  `;
}
