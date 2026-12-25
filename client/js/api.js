export async function request(method, url, data) {
  const options = { method };
  if (data !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);
  const text = await response.text();
  const isJson = response.headers.get("content-type")?.includes("application/json");
  const result = text && isJson ? JSON.parse(text) : text || null;

  if (!response.ok) {
    const error = new Error(result?.message || "Ошибка HTTP " + response.status);
    error.status = response.status;
    error.code = result?.code;
    error.fields = Array.isArray(result?.fields) ? result.fields : [];
    throw error;
  }

  return result;
}
