const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }
  return data;
}

export const api = {
  getServices: () => request("/api/services"),
  getGallery: () => request("/api/gallery"),
  getAvailability: (date) => request(`/api/bookings/availability?date=${date}`),
  createBooking: (payload) =>
    request("/api/bookings", { method: "POST", body: JSON.stringify(payload) }),
};
