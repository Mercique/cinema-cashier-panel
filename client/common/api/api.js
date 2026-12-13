import { API_BASE_URL, HTTP_ERROR } from "./api.constants.js";

export async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `${HTTP_ERROR} ${response.status}`);
  }

  return data;
}
