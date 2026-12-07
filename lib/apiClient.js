import { API_URL } from "@/lib/api";

async function getToken() {
  const res = await fetch("/api/token", { cache: "no-store" });
  if (!res.ok) throw new Error("Please sign in first");
  const data = await res.json();
  return data.token;
}

export async function apiFetch(path, options = {}) {
  const token = await getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "Request failed");
    err.status = res.status;
    throw err;
  }
  return data;
}
