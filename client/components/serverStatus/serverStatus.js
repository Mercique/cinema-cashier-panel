import { SERVER } from "../../js/constants.js";

export function serverStatus() {
  return `<p id="server-status" role="status">${SERVER.checking}</p>`;
}

export async function checkServer() {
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
