import { createHeader } from "./components/header/header.js";
import { createFooter } from "./components/footer/footer.js";

export function mountLayout(container) {
  container.classList.add("layout");

  const header = createHeader();
  header.classList.add("layout__header");

  const main = document.createElement("main");
  main.className = "layout__main";

  const footer = createFooter();
  footer.classList.add("layout__footer");

  container.replaceChildren(header, main, footer);
  return main;
}
