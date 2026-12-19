import { PAGE } from "./constants.js";
import { header, setupTheme } from "../components/header/header.js";
import { main } from "../components/main/main.js";
import { notFound } from "../components/notFound/notFound.js";
import { footer } from "../components/footer/footer.js";
import { checkServer } from "../components/serverStatus/serverStatus.js";
import { loginModal, setupLoginModal } from "../components/loginModal/loginModal.js";

const isHome = location.pathname === "/" || location.pathname === "/index.html";
document.title = isHome ? PAGE.name : `404 — ${PAGE.notFound} | ${PAGE.name}`;
document.body.innerHTML = `
  ${header()}
  ${isHome ? main() : notFound()}
  ${footer()}
  ${loginModal()}
`;

setupTheme();
setupLoginModal();
checkServer();
