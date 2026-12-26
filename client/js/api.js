export async function request(method, url, data) {
  const options = { method, headers: {} };
  if (data !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);
  const result = await response.json();

  if (!response.ok) {
    const error = new Error(result.message || "Ошибка HTTP " + response.status);
    error.status = response.status;
    error.code = result.code;
    error.fields = result.fields || [];
    throw error;
  }

  return result;
}
