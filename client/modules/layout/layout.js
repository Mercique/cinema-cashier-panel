import { createHeader } from "./components/header/header.js";
import { createFooter } from "./components/footer/footer.js";

export function mountLayout(container) {
  const main = document.createElement("main");
  main.className = "page";

  container.replaceChildren(createHeader(), main, createFooter());
  return main;
}
