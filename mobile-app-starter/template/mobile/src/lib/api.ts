import { BACKEND_URL } from "./config";
import { getAuthHeaders } from "./authClient";

// Authed fetch wrapper. Pass a path like "/api/sample/"; base URL + bearer token
// are added for you. Trailing slashes are fine (backend runs strict:false).
export async function apiFetch<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}
