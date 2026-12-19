import { PAGE } from "./constants.js";
import { header, setupTheme } from "../components/header/header.js";
import { main } from "../components/main/main.js";
import { footer } from "../components/footer/footer.js";
import { checkServer } from "../components/serverStatus/serverStatus.js";
import { loginModal, setupLoginModal } from "../components/loginModal/loginModal.js";

document.title = PAGE.name;
document.body.innerHTML = `
  ${header()}
  ${main()}
  ${footer()}
  ${loginModal()}
`;

setupTheme();
setupLoginModal();
checkServer();
