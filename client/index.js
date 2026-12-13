import { APP_NAME } from "./common/constants/app.constants.js";
import { mountLayout } from "./modules/layout/layout.js";

const ROOT_ID = "app";
const app = document.getElementById(ROOT_ID);
if (!app) {
  throw new Error(`Не найден элемент #${ROOT_ID}`);
}

document.title = APP_NAME;
const main = mountLayout(app);
