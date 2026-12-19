import { PAGE } from "../js/constants.js";

export function header() {
  return `
    <header>
      <a class="brand" href="/" title="${PAGE.home}">
        <img src="/assets/logo.svg" alt="">
        <span id="app-name">${PAGE.name}</span>
      </a>
      <button id="theme-button" type="button"></button>
    </header>
  `;
}
