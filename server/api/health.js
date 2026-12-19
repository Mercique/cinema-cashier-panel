import { API_PATH, HEALTH_PATH, HEALTH_RESPONSE } from "../constants/index.js";

export function getHealth(url) {
  const route = url.endsWith("/") ? url.slice(0, -1) : url;

  if (route === API_PATH || route === HEALTH_PATH) {
    return HEALTH_RESPONSE;
  }

  return null;
}
