import { createIndicator } from "../../../../common/ui/indicator/indicator.js";
import { checkHealth } from "../../api/health.js";
import { SERVER_MESSAGE, SERVER_STATE } from "./serverStatus.constants.js";

export function createServerStatus() {
  const status = document.createElement("p");
  status.className = "server-status";
  status.setAttribute("role", "status");

  const label = document.createElement("span");
  label.className = "server-status__label";
  label.textContent = SERVER_MESSAGE.CHECKING;
  status.append(createIndicator(), label);

  checkHealth()
    .then(() => {
      status.classList.add(`server-status--${SERVER_STATE.ONLINE}`);
      label.textContent = SERVER_MESSAGE.ONLINE;
    })
    .catch((error) => {
      status.classList.add(`server-status--${SERVER_STATE.OFFLINE}`);
      label.textContent = SERVER_MESSAGE.OFFLINE;
      console.warn(label.textContent, error.message);
    });

  return status;
}
